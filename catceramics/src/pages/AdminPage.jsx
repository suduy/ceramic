import React, { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import { Plus, Trash2, Edit2, X, Check, Image as ImageIcon, Search, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Nghi Trà', 'Thường Nhật', 'Mỹ Thực'];
const SUB_CATEGORIES = {
  'Nghi Trà': ['Chén', 'Ấm', 'Khác'],
  'Thường Nhật': ['Chén', 'Dĩa', 'Tô', 'Dĩa dài', 'Khác'],
  'Mỹ Thực': ['Dĩa', 'Dĩa dài', 'Tô', 'Khác'],
};

const API_URL = import.meta.env.PROD ? './api.php' : 'http://localhost/api.php';

const formatPrice = (p) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

const emptyForm = { name: '', description: '', price: '', image: '', category: 'Nghi Trà', subCategory: 'Chén', artSpecs: '', materials: '', care: '' };

// ─── Modal ───────────────────────────────────────────────────────────────────
const ProductModal = ({ product, onClose, onSave }) => {
  const [form, setForm] = useState(product ? { ...product, price: String(product.price) } : emptyForm);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleCategoryChange = (cat) => {
    const firstSub = SUB_CATEGORIES[cat]?.[0] || '';
    setForm(f => ({ ...f, category: cat, subCategory: firstSub }));
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadMsg('❌ Chỉ chấp nhận file hình ảnh.');
      return;
    }
    // In dev mode (Vite, no PHP server) – convert to base64 so it survives hard reload
    if (!import.meta.env.PROD) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        set('image', ev.target.result); // base64 data URL, persists in localStorage
        setUploadMsg('⚠️ Dev mode: ảnh lưu dạng base64 cục bộ. Trên server thật sẽ upload file thật.');
      };
      reader.readAsDataURL(file);
      return;
    }
    setUploading(true);
    setUploadMsg('');
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res = await fetch(API_URL, { method: 'POST', body: fd });
      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch {
        setUploadMsg('❌ Server lỗi (không phải JSON): ' + text.slice(0, 150));
        return;
      }
      if (data.status === 'success') {
        set('image', data.url);
        setUploadMsg('✅ Upload thành công!');
      } else {
        setUploadMsg('❌ ' + (data.message || 'Upload thất bại'));
      }
    } catch (err) {
      setUploadMsg('❌ Lỗi kết nối: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave({ ...form, price: Number(form.price) });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-stone-200 dark:border-stone-800 sticky top-0 bg-stone-50 dark:bg-stone-900 z-10">
          <div>
            <span className="font-label-caps text-[10px] tracking-[0.25em] uppercase text-stone-400">{product ? 'Chỉnh Sửa' : 'Thêm Mới'}</span>
            <h2 className="font-headline-md text-xl text-stone-800 dark:text-stone-100 mt-1">{product ? product.name : 'Sản Phẩm Mới'}</h2>
          </div>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-8 flex flex-col gap-7">
          {/* Image Preview + Upload */}
          <div className="flex gap-4 items-start">
            <div className="w-24 h-24 shrink-0 bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 overflow-hidden">
              {form.image ? (
                <img src={form.image} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-stone-300 dark:text-stone-600">
                  <ImageIcon size={28} />
                </div>
              )}
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="admin-label">Hình Ảnh</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="admin-input flex-1 text-sm"
                  placeholder="/assets/tên-file.png"
                  value={form.image}
                  onChange={e => set('image', e.target.value)}
                />
                <label className="flex items-center gap-2 px-3 py-2 border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-400 hover:border-stone-800 dark:hover:border-stone-200 transition-colors cursor-pointer text-xs font-label-caps uppercase tracking-wider shrink-0">
                  {uploading ? 'Đang tải...' : <><ImageIcon size={14} /> Upload</>}
                  <input type="file" className="hidden" accept="image/*" onChange={handleUpload} disabled={uploading} />
                </label>
              </div>
              {uploading && <div className="h-1 bg-stone-200 dark:bg-stone-700 overflow-hidden"><div className="h-full bg-stone-600 animate-pulse w-3/4" /></div>}
              {uploadMsg && <p className="text-[11px] leading-snug text-stone-500 dark:text-stone-400 mt-1">{uploadMsg}</p>}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="admin-label">Tên Sản Phẩm *</label>
            <input className="admin-input" required value={form.name} onChange={e => set('name', e.target.value)} placeholder="VD: Chawan Hắc Diện" />
          </div>

          {/* Category + SubCategory */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Danh Mục *</label>
              <div className="relative">
                <select
                  className="admin-input appearance-none pr-8 cursor-pointer"
                  value={form.category}
                  onChange={e => handleCategoryChange(e.target.value)}
                  required
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="admin-label">Phân Loại</label>
              <div className="relative">
                <select
                  className="admin-input appearance-none pr-8 cursor-pointer"
                  value={form.subCategory}
                  onChange={e => set('subCategory', e.target.value)}
                >
                  {(SUB_CATEGORIES[form.category] || []).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="admin-label">Giá (VNĐ) *</label>
            <input
              type="number" min="0" className="admin-input" required
              value={form.price} onChange={e => set('price', e.target.value)}
              placeholder="VD: 1250000"
            />
            {form.price && <p className="text-xs text-stone-400 mt-1">{formatPrice(Number(form.price))}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="admin-label">Mô Tả</label>
            <textarea
              className="admin-input resize-none" rows={3}
              value={form.description} onChange={e => set('description', e.target.value)}
              placeholder="Mô tả ngắn về sản phẩm..."
            />
          </div>

          {/* Optional Detail Sections */}
          <div className="border-t border-stone-100 dark:border-stone-800 pt-6">
            <span className="admin-label block mb-4">Thông Tin Chi Tiết (Tùy Chọn)</span>

            {[
              { key: 'artSpecs',  label: 'Thông Số Nghệ Thuật', placeholder: 'VD: Được vuốt tay hoàn toàn trên bàn xoay truyền thống. Nung củi ở nhiệt độ 1280°C trong 48 giờ...' },
              { key: 'materials', label: 'Vật Liệu & Men',         placeholder: 'VD: Đất sét Trúc Thôn phối trộn cùng cao lanh tinh khiết...' },
              { key: 'care',      label: 'Chăm Sóc',               placeholder: 'VD: Rửa bằng tay với nước ấm và khăn mềm...' },
            ].map(field => (
              <div key={field.key} className="mb-5">
                <label className="flex items-center gap-3 cursor-pointer mb-2 group">
                  <input
                    type="checkbox"
                    checked={!!form[field.key]}
                    onChange={e => set(field.key, e.target.checked ? (form[field.key] || field.placeholder) : '')}
                    className="w-4 h-4 accent-stone-800 cursor-pointer"
                  />
                  <span className="admin-label mb-0 group-hover:text-stone-700 transition-colors">{field.label}</span>
                </label>
                {form[field.key] !== '' && form[field.key] !== undefined && (
                  <textarea
                    className="admin-input resize-y"
                    rows={3}
                    value={form[field.key]}
                    onChange={e => set(field.key, e.target.value)}
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-2 border-t border-stone-100 dark:border-stone-800">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-xs font-label-caps uppercase tracking-wider text-stone-600 dark:text-stone-400 border border-stone-300 dark:border-stone-600 hover:border-stone-800 transition-colors">
              Hủy
            </button>
            <button
              type="submit" disabled={saving}
              className="px-6 py-2.5 text-xs font-label-caps uppercase tracking-wider bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 hover:bg-stone-700 dark:hover:bg-stone-300 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <Check size={14} /> {saving ? 'Đang lưu...' : (product ? 'Cập Nhật' : 'Tạo Sản Phẩm')}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// ─── Delete Confirm ───────────────────────────────────────────────────────────
const DeleteModal = ({ product, onClose, onConfirm }) => (
  <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm" onClick={onClose}>
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 w-full max-w-sm p-8 shadow-2xl"
      onClick={e => e.stopPropagation()}
    >
      <h3 className="font-headline-md text-lg text-stone-800 dark:text-stone-100 mb-2">Xác Nhận Xóa</h3>
      <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">Bạn có chắc muốn xóa <strong className="text-stone-700 dark:text-stone-200">"{product.name}"</strong>? Hành động này không thể hoàn tác.</p>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="px-4 py-2 text-xs font-label-caps uppercase tracking-wider text-stone-600 border border-stone-300 hover:border-stone-600 transition-colors">Hủy</button>
        <button onClick={onConfirm} className="px-4 py-2 text-xs font-label-caps uppercase tracking-wider bg-red-600 text-white hover:bg-red-700 transition-colors flex items-center gap-2">
          <Trash2 size={13} /> Xóa
        </button>
      </div>
    </motion.div>
  </div>
);

// ─── Main AdminPage ───────────────────────────────────────────────────────────
const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('admin_auth') === 'true');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();

  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState(null);

  // ─ Auth ─
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === '2512') { localStorage.setItem('admin_auth', 'true'); setIsAuthenticated(true); }
    else setError('Mật mã không đúng.');
  };
  const handleLogout = () => { localStorage.removeItem('admin_auth'); setIsAuthenticated(false); };

  // ─ Filter ─
  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, activeCategory, search]);

  const counts = useMemo(() => {
    const c = { all: products.length };
    CATEGORIES.forEach(cat => { c[cat] = products.filter(p => p.category === cat).length; });
    return c;
  }, [products]);

  const handleSave = async (data) => {
    if (editingProduct) await updateProduct(editingProduct.id, data);
    else await addProduct(data);
    setEditingProduct(null);
    setIsAddOpen(false);
  };

  const handleDelete = async () => {
    if (deletingProduct) await deleteProduct(deletingProduct.id);
    setDeletingProduct(null);
  };

  // ─── Login Screen ─────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center">
        <div className="w-full max-w-sm px-8">
          <div className="text-center mb-10">
            <img src="/assets/logo.png" alt="Cat Ceramics" className="h-16 w-auto mx-auto mb-4 object-contain" />
            <span className="font-label-caps text-[10px] tracking-[0.3em] uppercase text-stone-400">Khu Vực Quản Trị</span>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Nhập mật mã..."
              className="w-full px-4 py-4 bg-transparent border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 font-sans tracking-[0.3em] text-center text-sm transition-colors"
            />
            {error && <p className="text-red-500 text-xs text-center">{error}</p>}
            <button type="submit" className="w-full bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 py-4 font-label-caps uppercase tracking-[0.2em] text-[10px] hover:bg-stone-700 dark:hover:bg-stone-300 transition-colors">
              Tiến Vào
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ─── Admin Dashboard ──────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 pt-20">
      {/* Top Bar */}
      <div className="sticky top-[64px] z-40 bg-stone-50/95 dark:bg-stone-950/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-6 md:px-10 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div>
            <span className="font-label-caps text-[10px] tracking-[0.25em] uppercase text-stone-400">Cat Ceramics</span>
            <h1 className="font-headline-md text-xl text-stone-800 dark:text-stone-100">Quản Lý Sản Phẩm</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setEditingProduct(null); setIsAddOpen(true); }}
              className="flex items-center gap-2 px-5 py-2.5 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 text-xs font-label-caps uppercase tracking-wider hover:bg-stone-700 transition-colors"
            >
              <Plus size={15} /> Thêm Sản Phẩm
            </button>
            <button onClick={handleLogout} className="p-2.5 border border-stone-300 dark:border-stone-700 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:border-stone-800 dark:hover:border-stone-200 transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[{ label: 'Tổng sản phẩm', value: counts.all }, ...CATEGORIES.map(c => ({ label: c, value: counts[c] || 0 }))].map(s => (
            <div key={s.label} className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-5 py-4">
              <span className="font-label-caps text-[9px] uppercase tracking-widest text-stone-400 block mb-1">{s.label}</span>
              <span className="font-display text-3xl text-stone-800 dark:text-stone-100">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Category tabs */}
          <div className="flex gap-1 flex-wrap">
            {[{ key: 'all', label: 'Tất Cả' }, ...CATEGORIES.map(c => ({ key: c, label: c }))].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-4 py-2 text-[10px] font-label-caps uppercase tracking-wider transition-colors ${activeCategory === tab.key ? 'bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900' : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:border-stone-500'}`}
              >
                {tab.label} ({tab.key === 'all' ? counts.all : counts[tab.key] || 0})
              </button>
            ))}
          </div>
          {/* Search */}
          <div className="relative md:ml-auto md:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text" placeholder="Tìm sản phẩm..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 focus:outline-none focus:border-stone-500 transition-colors"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 group relative flex flex-col hover:border-stone-400 dark:hover:border-stone-600 transition-colors"
              >
                {/* Image */}
                <div className="aspect-square overflow-hidden bg-stone-100 dark:bg-stone-800 relative">
                  <img
                    src={product.image || '/assets/prod_1.png'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={e => { e.target.src = '/assets/prod_1.png'; }}
                  />
                  {/* Actions overlay */}
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/50 transition-colors duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => { setEditingProduct(product); setIsAddOpen(true); }}
                      className="p-2.5 bg-stone-50 text-stone-800 hover:bg-white transition-colors"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      onClick={() => setDeletingProduct(product)}
                      className="p-2.5 bg-red-500 text-white hover:bg-red-600 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="px-4 py-4 flex flex-col gap-1 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-label-caps text-[9px] tracking-widest uppercase text-stone-400 bg-stone-100 dark:bg-stone-800 px-2 py-0.5">{product.category}</span>
                    {product.subCategory && (
                      <span className="font-label-caps text-[9px] tracking-widest uppercase text-stone-300 dark:text-stone-600">{product.subCategory}</span>
                    )}
                  </div>
                  <h3 className="font-headline-md text-sm text-stone-800 dark:text-stone-100 leading-tight mt-1 line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-stone-400 dark:text-stone-500 line-clamp-2 leading-relaxed mt-1">{product.description}</p>
                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <span className="font-body-md text-sm font-medium text-stone-700 dark:text-stone-300">{formatPrice(product.price)}</span>
                    <button
                      onClick={() => { setEditingProduct(product); setIsAddOpen(true); }}
                      className="text-[9px] font-label-caps uppercase tracking-wider text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
                    >
                      Sửa →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="col-span-full py-24 text-center text-stone-400 dark:text-stone-600">
              <ImageIcon size={36} className="mx-auto mb-3 opacity-30" />
              <p className="font-label-caps text-xs uppercase tracking-widest">Không tìm thấy sản phẩm</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isAddOpen && (
          <ProductModal
            product={editingProduct}
            onClose={() => { setIsAddOpen(false); setEditingProduct(null); }}
            onSave={handleSave}
          />
        )}
        {deletingProduct && (
          <DeleteModal
            product={deletingProduct}
            onClose={() => setDeletingProduct(null)}
            onConfirm={handleDelete}
          />
        )}
      </AnimatePresence>

      <style>{`
        .admin-label { display: block; font-family: var(--font-label-caps, sans-serif); font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: #78716c; margin-bottom: 6px; }
        .dark .admin-label { color: #78716c; }
        .admin-input { width: 100%; padding: 10px 12px; background: transparent; border: 1px solid #d6d3d1; color: #292524; font-size: 13px; transition: border-color 0.2s; outline: none; }
        .admin-input:focus { border-color: #44403c; }
        .dark .admin-input { border-color: #44403c; color: #e7e5e4; }
        .dark .admin-input:focus { border-color: #a8a29e; }
      `}</style>
    </div>
  );
};

export default AdminPage;
