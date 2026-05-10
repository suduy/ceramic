import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
const logo = '/assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-10 py-3 md:py-4 transition-colors duration-500 ${isOpen ? 'bg-transparent border-transparent' : 'bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-800'} text-stone-800 dark:text-stone-200 font-serif antialiased text-sm`}>
        <Link to="/" className="flex items-center relative z-50" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Cat Ceramics Logo" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <Link className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-700 ease-in-out cursor-pointer" to="/collection">Bộ Sưu Tập</Link>
          <Link className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-700 ease-in-out cursor-pointer" to="/philosophy">Triết Lý</Link>
          <Link className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-700 ease-in-out cursor-pointer" to="/heritage">Di Sản</Link>
          <Link className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-700 ease-in-out cursor-pointer" to="/wholesale">Đối Tác</Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/contact" className="border border-stone-800 dark:border-stone-200 px-4 py-2 text-stone-900 dark:text-stone-50 hover:bg-stone-900 hover:text-stone-50 transition-colors duration-700 cursor-pointer uppercase font-label-caps text-[10px] tracking-widest">
            Liên Hệ
          </Link>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-stone-800 dark:text-stone-200 hover:text-stone-500 transition-colors"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-stone-800 text-stone-50 text-[9px] flex items-center justify-center rounded-full font-sans font-medium translate-x-1/4 -translate-y-1/4">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex md:hidden items-center gap-2">
          <button 
            onClick={() => { setIsOpen(false); setIsCartOpen(true); }}
            className="relative p-2 text-stone-800 dark:text-stone-200"
          >
            <ShoppingBag size={22} strokeWidth={1.2} />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-stone-800 text-stone-50 text-[9px] flex items-center justify-center rounded-full font-sans font-medium translate-x-1/4 -translate-y-1/4">
                {totalItems}
              </span>
            )}
          </button>

          <button 
            className="p-2 text-stone-800 dark:text-stone-200 focus:outline-none relative z-50 transition-transform active:scale-95"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-stone-50/95 dark:bg-stone-950/95 flex flex-col items-center justify-center font-serif"
          >
            <motion.div 
              className="flex flex-col gap-10 text-center text-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            >
              <Link onClick={toggleMenu} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors" to="/collection">Bộ Sưu Tập</Link>
              <Link onClick={toggleMenu} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors" to="/philosophy">Triết Lý</Link>
              <Link onClick={toggleMenu} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors" to="/heritage">Di Sản</Link>
              <Link onClick={toggleMenu} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors" to="/wholesale">Đối Tác</Link>
              <motion.button 
                onClick={() => { toggleMenu(); navigate('/contact'); }}
                className="mt-6 border border-stone-800 dark:border-stone-200 px-10 py-4 text-stone-900 dark:text-stone-50 active:bg-stone-900 active:text-stone-50 transition-colors duration-700 uppercase font-label-caps text-xs tracking-[0.2em]"
                whileTap={{ scale: 0.95 }}
              >
                Liên Hệ
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
