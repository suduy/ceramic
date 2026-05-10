<?php
// Catch ALL PHP errors and return them as JSON instead of HTML
set_error_handler(function($errno, $errstr) {
    if (!headers_sent()) {
        header("Content-Type: application/json");
        http_response_code(500);
    }
    echo json_encode(["status" => "error", "message" => "PHP Error [$errno]: $errstr"]);
    exit;
});

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'OPTIONS') {
    header("Content-Type: application/json");
    exit;
}

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
// Visit: yourdomain.com/api.php?check=1
if (isset($_GET['check'])) {
    header("Content-Type: application/json");
    $dir       = __DIR__;
    $assetsDir = $dir . '/assets/';
    $jsonFile  = $dir . '/products.json';

    $testFile    = $dir . '/.write_test_' . uniqid();
    $canWriteDir = @file_put_contents($testFile, 'ok') !== false;
    if ($canWriteDir) @unlink($testFile);

    $canWriteAssets = false;
    if (!file_exists($assetsDir)) {
        $canWriteAssets = @mkdir($assetsDir, 0755, true);
    } else {
        $testAsset = $assetsDir . '.write_test_' . uniqid();
        $canWriteAssets = @file_put_contents($testAsset, 'ok') !== false;
        if ($canWriteAssets) @unlink($testAsset);
    }

    // Check if finfo is available
    $finfoAvailable = function_exists('finfo_open');

    echo json_encode([
        'status'               => 'ok',
        'php_version'          => PHP_VERSION,
        'can_write_root'       => $canWriteDir,
        'can_write_assets'     => $canWriteAssets,
        'products_json_exists' => file_exists($jsonFile),
        'finfo_available'      => $finfoAvailable,
        'upload_max_filesize'  => ini_get('upload_max_filesize'),
        'post_max_size'        => ini_get('post_max_size'),
        'advice'               => !$canWriteDir
            ? 'Thiếu quyền ghi. Vào cPanel > File Manager > chuột phải thư mục > Change Permissions > đặt 755.'
            : 'Tất cả OK! Website sẵn sàng hoạt động.'
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

// ─── FILE UPLOAD ──────────────────────────────────────────────────────────────
// Must handle BEFORE any Content-Type header so multipart/form-data parses correctly
if ($method === 'POST' && isset($_FILES['image'])) {
    header("Content-Type: application/json");

    // Check PHP upload error codes
    $file_error = $_FILES['image']['error'];
    if ($file_error !== UPLOAD_ERR_OK) {
        $errors = [
            UPLOAD_ERR_INI_SIZE   => 'File quá lớn (vượt upload_max_filesize trong php.ini)',
            UPLOAD_ERR_FORM_SIZE  => 'File quá lớn (vượt MAX_FILE_SIZE trong form)',
            UPLOAD_ERR_PARTIAL    => 'File chỉ được tải lên một phần',
            UPLOAD_ERR_NO_FILE    => 'Không có file nào được tải lên',
            UPLOAD_ERR_NO_TMP_DIR => 'Thiếu thư mục tạm trên server',
            UPLOAD_ERR_CANT_WRITE => 'Không thể ghi file ra đĩa',
            UPLOAD_ERR_EXTENSION  => 'Extension PHP chặn upload',
        ];
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => $errors[$file_error] ?? "Lỗi upload: code $file_error"]);
        exit;
    }

    // Validate: use getimagesize() — works on ALL hosts, no extension needed
    $imageInfo = @getimagesize($_FILES['image']['tmp_name']);
    if ($imageInfo === false) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "File không phải hình ảnh hợp lệ (getimagesize thất bại)"]);
        exit;
    }
    $allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!in_array($imageInfo['mime'], $allowedMimes)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Định dạng không được phép: " . $imageInfo['mime'] . ". Chỉ chấp nhận jpg, png, webp, gif."]);
        exit;
    }

    // Ensure assets directory exists
    $target_dir = __DIR__ . '/assets/';
    if (!file_exists($target_dir)) {
        if (!@mkdir($target_dir, 0755, true)) {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => "Không thể tạo thư mục assets/. Kiểm tra quyền ghi thư mục gốc (cần 755)."]);
            exit;
        }
    }

    // Build safe filename
    $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif'])) $ext = 'jpg';
    $new_filename = 'upload_' . uniqid() . '.' . $ext;
    $target_file  = $target_dir . $new_filename;

    if (@move_uploaded_file($_FILES['image']['tmp_name'], $target_file)) {
        echo json_encode([
            "status" => "success",
            "url"    => '/assets/' . $new_filename,
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "status"  => "error",
            "message" => "move_uploaded_file thất bại. Thư mục assets/ thiếu quyền ghi (cần chmod 755 hoặc 777).",
            "assets_writable" => is_writable($target_dir),
            "assets_exists"   => file_exists($target_dir),
        ]);
    }
    exit;
}

// ─── JSON API (GET / POST products) ──────────────────────────────────────────
header("Content-Type: application/json");

$dataFile = __DIR__ . '/products.json';

if (!file_exists($dataFile)) {
    $defaults = [
        ["id" => 1, "name" => "Chawan Hắc Diện", "description" => "Chén matcha sậm màu với lớp men rạn tự nhiên.", "price" => 1250000, "image" => "/assets/prod_1.png", "category" => "Nghi Trà", "subCategory" => "Chén"],
        ["id" => 2, "name" => "Ấm Kyusu Tỳ Sa",  "description" => "Kiểu dáng kyusu truyền thống mộc mạc từ Tokoname.", "price" => 1850000, "image" => "/assets/prod_2.png", "category" => "Nghi Trà", "subCategory" => "Ấm"],
    ];
    @file_put_contents($dataFile, json_encode($defaults, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

if ($method === 'GET') {
    $content = @file_get_contents($dataFile);
    echo $content !== false ? $content : json_encode(["error" => "Cannot read products.json"]);
    exit;
}

if ($method === 'POST') {
    $input = file_get_contents('php://input');
    $data  = json_decode($input, true);
    if (is_array($data)) {
        @file_put_contents($dataFile, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        echo json_encode(["status" => "success", "count" => count($data)]);
    } else {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Invalid JSON"]);
    }
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed"]);
?>
