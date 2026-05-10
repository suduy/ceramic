import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const CartSidebar = () => {
  const navigate = useNavigate();
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart } = useCart();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[60]"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-surface z-[70] shadow-2xl flex flex-col border-l border-stone-200 dark:border-stone-800"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 md:px-8 py-6 border-b border-stone-200 dark:border-stone-800">
              <h2 className="font-headline-md text-xl md:text-2xl text-primary">Túi Của Bạn</h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-stone-400 hover:text-stone-800 transition-colors"
              >
                <X size={24} strokeWidth={1} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-6 flex flex-col gap-8">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                  <p className="font-label-caps tracking-widest uppercase text-[10px]">Túi trống</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 items-start">
                    <img src={item.image} alt={item.name} className="w-20 h-24 object-cover bg-stone-100" />
                    <div className="flex-1 flex flex-col h-24">
                      <span className="font-label-caps text-[8px] uppercase tracking-widest text-stone-400 mb-1 line-clamp-1">{item.category} {item.subCategory ? `• ${item.subCategory}` : ''}</span>
                      <h3 className="font-headline-sm text-sm text-stone-800 dark:text-stone-200 mb-1 line-clamp-1">{item.name}</h3>
                      <span className="font-body-md text-stone-500 text-xs mb-3">{formatPrice(item.price)}</span>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center border border-stone-200 dark:border-stone-800">
                          <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 text-stone-400 hover:text-stone-800 transition-colors">
                            <Minus size={12} />
                          </button>
                          <span className="font-body-md text-xs px-2 min-w-[24px] text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 text-stone-400 hover:text-stone-800 transition-colors">
                            <Plus size={12} />
                          </button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-stone-400 hover:text-stone-800 transition-colors p-1">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-stone-200 dark:border-stone-800 p-6 md:p-8 bg-stone-50 dark:bg-stone-900/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-label-caps uppercase tracking-widest text-[10px] text-stone-500">Tổng Cộng</span>
                  <span className="font-body-md text-lg text-stone-800 dark:text-stone-200">{formatPrice(total)}</span>
                </div>
                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full bg-stone-900 text-stone-50 py-5 font-label-caps uppercase tracking-[0.2em] text-[10px] hover:bg-stone-800 transition-colors duration-500"
                >
                  Gửi Yêu Cầu Đơn Hàng
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
