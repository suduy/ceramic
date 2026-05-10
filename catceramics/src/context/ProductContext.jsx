import React, { createContext, useContext, useState, useEffect } from 'react';
const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

// The API URL will be relative to the hosting root in production
const API_URL = import.meta.env.PROD ? './api.php' : 'http://localhost/api.php';

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // In dev mode, if you don't have PHP running locally, it will fail and use mock data
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch from API');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.warn('API not available, using mock or localStorage data:', error.message);
      const saved = localStorage.getItem('cat_ceramics_products');
      let parsedSaved = saved ? JSON.parse(saved) : null;

      // Force refresh if the user doesn't have exactly 6 items (our new mock set)
      const mockData = [
        // Nghi TRÀ
        {
          id: 1,
          name: 'Chawan Hắc Diện',
          description: 'Chén matcha sậm màu với lớp men rạn tự nhiên, lưu giữ trọn vẹn hơi ấm và hương vị nguyên bản của trà đạo.',
          price: 1250000,
          image: '/assets/prod_1.png',
          category: 'Nghi Trà',
          subCategory: 'Chén'
        },
        {
          id: 2,
          name: 'Ấm Kyusu Tỳ Sa',
          description: 'Kiểu dáng kyusu truyền thống mộc mạc từ Tokoname, phù hợp cho những buổi thiền trà chậm rãi.',
          price: 1850000,
          image: '/assets/prod_2.png',
          category: 'Nghi Trà',
          subCategory: 'Ấm'
        },
        {
          id: 3,
          name: 'Bộ Sake Men Rạn Hagi',
          description: 'Bộ bình và hai chén sake với lớp men Hagi trứ danh, đổi màu mượt mà theo thời gian sử dụng.',
          price: 2150000,
          image: '/assets/sake_set_hagi.png',
          category: 'Nghi Trà',
          subCategory: 'Khác'
        },
        {
          id: 4,
          name: 'Lọ Trà Gốm Raku',
          description: 'Chaire (lọ đựng trà) nung theo kỹ thuật Raku độc đáo, giữ cho bột matcha luôn đạt độ tươi hoàn hảo.',
          price: 1450000,
          image: '/assets/raku_tea_jar.png',
          category: 'Nghi Trà',
          subCategory: 'Khác'
        },
        {
          id: 5,
          name: 'Chén Trà Bizen',
          description: 'Nung củi không tráng men, chén trà Bizen mang những vệt tro bay tự nhiên đầy chất Wabi-Sabi.',
          price: 950000,
          image: '/assets/bizen_tea_bowl.png',
          category: 'Nghi Trà',
          subCategory: 'Chén'
        },

        // THƯỜNG NHẬT
        {
          id: 6,
          name: 'Set Chén Dĩa Phục Vụ',
          description: 'Thiết kế tối giản, vành mỏng dễ xếp chồng. Chịu nhiệt tốt, hoàn hảo cho bữa ăn gia đình.',
          price: 850000,
          image: '/assets/serving_set_minimalist.png',
          category: 'Thường Nhật',
          subCategory: 'Dĩa'
        },
        {
          id: 7,
          name: 'Tô Mino Xám Khói',
          description: 'Tô gốm dung tích vừa phải với lớp men xám khói, phù hợp cho canh hoặc mì ramen.',
          price: 550000,
          image: '/assets/mino_smoky_bowl.png',
          category: 'Thường Nhật',
          subCategory: 'Tô'
        },
        {
          id: 8,
          name: 'Cốc Cà Phê Mộc',
          description: 'Cốc (Mug) dáng trụ cổ điển, giữ nhiệt cực tốt. Bề mặt nhám nhẹ mang lại cảm giác cầm nắm vững chãi.',
          price: 450000,
          image: '/assets/mog_coffee_mug.png',
          category: 'Thường Nhật',
          subCategory: 'Chén'
        },
        {
          id: 9,
          name: 'Chén Cơm Men Mờ Trắng',
          description: 'Chén ăn cơm tiêu chuẩn, men trắng ngà mờ dịu mắt, dễ dàng kết hợp với nhiều không gian bàn ăn.',
          price: 250000,
          image: '/assets/white_matte_rice_bowl.png',
          category: 'Thường Nhật',
          subCategory: 'Chén'
        },
        {
          id: 10,
          name: 'Bình Hoa Thô Cắm Đơn',
          description: 'Bình hoa nhỏ phong cách Ikebana, phù hợp cắm một nhành cây hoặc bông hoa duy nhất để tạo điểm nhấn góc phòng.',
          price: 820000,
          image: '/assets/ikebana_vase_rough.png',
          category: 'Thường Nhật',
          subCategory: 'Khác'
        },
        {
          id: 11,
          name: 'Khay Chữ Nhật Trà Đạo',
          description: 'Khay gốm dài dùng để đặt các món tráng miệng wagashi, kết cấu nhám nhẹ như phiến đá tự nhiên.',
          price: 750000,
          image: '/assets/rectangular_tea_tray.png',
          category: 'Thường Nhật',
          subCategory: 'Dĩa dài'
        },

        // MỸ THỰC
        {
          id: 12,
          name: 'Dĩa Omakase "Vết Tích"',
          description: 'Tác phẩm độc bản với hình khối bất đối xứng. Lựa chọn số một cho các món Signature tại nhà hàng Fine Dining.',
          price: 2450000,
          image: '/assets/omakase_plate_traces.png',
          category: 'Mỹ Thực',
          subCategory: 'Dĩa'
        },
        {
          id: 13,
          name: 'Tô Men Chảy Nham Thạch',
          description: 'Sự giao thoa đầy táo bạo của đất và lửa, tạo nên hiệu ứng men chảy cực độc đáo. Đầy cá tính và có gu.',
          price: 3200000,
          image: '/assets/lava_flow_bowl.png',
          category: 'Mỹ Thực',
          subCategory: 'Tô'
        },
        {
          id: 14,
          name: 'Dĩa Dài Phục Vụ Cá',
          description: 'Thiết kế thuôn dài thanh lịch, nước men bóng mờ hoàn hảo cho các món nướng hoặc sashimi.',
          price: 1950000,
          image: '/assets/fish_serving_platter_long.png',
          category: 'Mỹ Thực',
          subCategory: 'Dĩa dài'
        },
        {
          id: 15,
          name: 'Bát Tôn Chân Cao',
          description: 'Dáng bát có đế cao trang trọng, thường được dùng để tôn lên các món súp cao cấp hoặc món hầm cầu kỳ.',
          price: 2100000,
          image: '/assets/high_foot_pedestal_bowl.png',
          category: 'Mỹ Thực',
          subCategory: 'Tô'
        },
        {
          id: 16,
          name: 'Dĩa Nông Men Tro Lửa',
          description: 'Bề mặt dĩa tái hiện lại cảnh củi cháy trong lò nung, tạo ra lớp men loang lổ đầy tính hội họa.',
          price: 2850000,
          image: '/assets/ash_fire_shallow_plate.png',
          category: 'Mỹ Thực',
          subCategory: 'Dĩa'
        },
        {
          id: 17,
          name: 'Dĩa Tròn Lòng Sâu "Bờ Cát"',
          description: 'Màu men xám tro thanh lịch pha chút vàng nhẹ, tạo khoảng không lý tưởng để tôn lên màu sắc nguyên liệu tươi.',
          price: 1650000,
          image: '/assets/sand_shore_deep_plate_round.png',
          category: 'Mỹ Thực',
          subCategory: 'Dĩa'
        },
        {
          id: 18,
          name: 'Bát "Bán Nguyệt" Cỡ Lớn',
          description: 'Với hình dáng miệng khuyết bất quy tắc, chiếc bát lớn này là tâm điểm của mọi bàn tiệc cao cấp.',
          price: 4500000,
          image: '/assets/half_moon_large_bowl.png',
          category: 'Mỹ Thực',
          subCategory: 'Tô'
        }
      ];

      // To ensure the new items load, we adjust the force refresh condition
      if (parsedSaved && parsedSaved.length !== mockData.length) {
        parsedSaved = null;
      }

      if (parsedSaved) { 
        // Sync images for default products (1-18) to ensure they use new local assets
        parsedSaved = parsedSaved.map(p => {
          const mockMatch = mockData.find(m => m.id === p.id);
          if (mockMatch && p.id <= 18) {
            return { ...p, image: mockMatch.image, category: p.category === 'Thưởng Trà' ? 'Nghi Trà' : p.category };
          }
          return p.category === 'Thưởng Trà' ? {...p, category: 'Nghi Trà'} : p;
        });
        localStorage.setItem('cat_ceramics_products', JSON.stringify(parsedSaved)); 
      } 
      setProducts(parsedSaved || mockData);

      // Save new mock data to localstorage so it persists in Admin
      if (!parsedSaved) {
        localStorage.setItem('cat_ceramics_products', JSON.stringify(mockData));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const saveToAPI = async (newProducts) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProducts)
      });
      if (!response.ok) throw new Error('Failed to save to API');
      localStorage.setItem('cat_ceramics_products', JSON.stringify(newProducts));
    } catch (error) {
      console.error('Error saving to API:', error);
      // Fallback to localStorage if API fails
      localStorage.setItem('cat_ceramics_products', JSON.stringify(newProducts));
    }
  };

  const addProduct = async (product) => {
    const newProduct = { ...product, id: Date.now() };
    const updated = [newProduct, ...products];
    setProducts(updated);
    await saveToAPI(updated);
  };

  const updateProduct = async (id, updatedProduct) => {
    const updated = products.map(p => p.id === id ? { ...updatedProduct, id } : p);
    setProducts(updated);
    await saveToAPI(updated);
  };

  const deleteProduct = async (id) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    await saveToAPI(updated);
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, loading }}>
      {children}
    </ProductContext.Provider>
  );
};
