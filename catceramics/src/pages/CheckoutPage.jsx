import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart, updateQuantity, removeFromCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending data to backend/webhook
    setTimeout(() => {
      setSubmitted(true);
      clearCart();
    }, 800);
  };

  if (cartItems.length === 0 && !submitted) {
    return (
      <div className="bg-surface min-h-screen pt-32 pb-24 flex flex-col items-center justify-center text-center px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <h2 className="font-headline-md text-2xl mb-6 text-stone-800 dark:text-stone-200">Túi Của Bạn Đang Trống</h2>
          <p className="font-body-md text-stone-500 mb-8 max-w-md mx-auto">Hãy quay lại bộ sưu tập và chọn những tạo tác phù hợp với không gian của bạn.</p>
          <Link 
            to="/collection"
            className="border border-stone-800 dark:border-stone-200 px-8 py-3 text-stone-900 dark:text-stone-50 hover:bg-stone-900 hover:text-stone-50 transition-colors duration-700 uppercase font-label-caps text-[10px] tracking-widest"
          >
            Khám Phá Tạo Tác
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen pt-[120px] md:pt-[160px] pb-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center py-20 max-w-2xl mx-auto"
          >
            <span className="font-label-caps uppercase tracking-[0.25em] text-[10px] text-stone-400 mb-6 block">Hoàn Tất</span>
            <h1 className="font-headline-lg text-4xl md:text-5xl text-stone-800 dark:text-stone-100 mb-8 leading-tight">Yêu Cầu Đã Được Gửi</h1>
            <p className="font-body-md text-stone-600 dark:text-stone-400 leading-relaxed mb-12">
              Cảm ơn bạn đã lựa chọn Cat Ceramics. Chúng tôi đã nhận được thông tin đơn hàng và sẽ liên hệ với bạn trong thời gian sớm nhất qua số điện thoại/email bạn cung cấp để xác nhận và sắp xếp giao hàng.
            </p>
            <Link 
              to="/"
              className="border border-stone-800 dark:border-stone-200 px-10 py-4 text-stone-900 dark:text-stone-50 hover:bg-stone-900 hover:text-stone-50 transition-colors duration-700 uppercase font-label-caps text-xs tracking-[0.2em]"
            >
              Trở Về Trang Chủ
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24"
          >
            {/* Left: Form */}
            <motion.div variants={fadeInUp} className="lg:col-span-7">
              <span className="font-label-caps uppercase tracking-[0.2em] text-[10px] text-stone-400 mb-4 block">Gửi Đơn Hàng</span>
              <h1 className="font-headline-lg text-3xl md:text-4xl text-stone-800 dark:text-stone-100 mb-10">Thông Tin Giao Nhận</h1>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Họ và Tên *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Số Điện Thoại *</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Email</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Địa Chỉ Giao Hàng *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                    className="bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Ghi Chú</label>
                  <textarea 
                    rows="3"
                    value={formData.notes}
                    onChange={e => setFormData({...formData, notes: e.target.value})}
                    placeholder="Ví dụ: Giao hàng trong giờ hành chính..."
                    className="bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="mt-8 bg-stone-900 text-stone-50 py-5 font-label-caps uppercase tracking-[0.2em] text-[10px] hover:bg-stone-800 transition-colors duration-500 w-full"
                >
                  Gửi Thông Tin Đặt Hàng
                </button>
              </form>
            </motion.div>

            {/* Right: Order Summary */}
            <motion.div variants={fadeInUp} className="lg:col-span-5">
              <div className="bg-stone-50 dark:bg-stone-900/40 p-8 md:p-12 border border-stone-200 dark:border-stone-800">
                <h3 className="font-headline-sm text-xl text-stone-800 dark:text-stone-200 mb-8 border-b border-stone-200 dark:border-stone-700 pb-4">Tóm Tắt Đơn Hàng</h3>
                
                <div className="flex flex-col gap-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex gap-4 items-start">
                      <div className="relative flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-20 h-24 object-cover bg-stone-200" />
                      </div>
                      <div className="flex-1 flex flex-col h-24">
                        <h4 className="font-headline-sm text-sm text-stone-800 dark:text-stone-200 line-clamp-1 mb-1">{item.name}</h4>
                        <div className="font-body-md text-xs text-stone-500 mb-3">
                          {formatPrice(item.price)}
                        </div>
                        
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center border border-stone-200 dark:border-stone-700">
                            <button 
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)} 
                              className="px-2 py-1 text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-body-md text-xs px-2 min-w-[24px] text-center">{item.quantity}</span>
                            <button 
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)} 
                              className="px-2 py-1 text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button 
                            type="button"
                            onClick={() => removeFromCart(item.id)} 
                            className="text-stone-400 hover:text-red-800 transition-colors p-1"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-200 dark:border-stone-700 pt-6 flex flex-col gap-4">
                  <div className="flex justify-between font-body-md text-sm text-stone-600 dark:text-stone-400">
                    <span>Tạm tính</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between font-body-md text-sm text-stone-600 dark:text-stone-400">
                    <span>Phí vận chuyển</span>
                    <span>Liên hệ sau</span>
                  </div>
                  <div className="flex justify-between items-end mt-4 pt-4 border-t border-stone-200 dark:border-stone-700">
                    <span className="font-label-caps uppercase tracking-widest text-[10px] text-stone-500">Tổng Cộng</span>
                    <span className="font-headline-md text-2xl text-stone-900 dark:text-stone-100">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
