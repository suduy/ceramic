import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useProducts } from '../context/ProductContext';

const heroImg = '/assets/collection_hero.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const categories = ['Nghi Trà', 'Thường Nhật', 'Mỹ Thực'];
const subCategories = ['Tất cả', 'Chén', 'Dĩa', 'Tô', 'Dĩa dài'];

const CollectionPage = () => {
  const navigate = useNavigate();
  const { products, loading } = useProducts();
  const [activeCategory, setActiveCategory] = useState('Nghi Trà');
  const [activeSubCategory, setActiveSubCategory] = useState('Tất cả');

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setActiveSubCategory('Tất cả');
  };

  const filteredProducts = products.filter(p => {
    if (p.category !== activeCategory) return false;
    if (activeCategory === 'Thường Nhật' || activeCategory === 'Mỹ Thực') {
      if (activeSubCategory === 'Tất cả') return true;
      return (p.subCategory || '') === activeSubCategory;
    }
    return true;
  });

  return (
    <div className="bg-surface min-h-screen flex flex-col overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <img
            src={heroImg}
            alt="Ceramic Collection"
            className="w-full h-full object-cover grayscale-[10%]"
          />
          <div className="absolute inset-0 bg-stone-900/40 dark:bg-stone-900/60"></div>
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16 md:mt-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-headline-lg text-4xl md:text-6xl lg:text-7xl text-stone-50 mb-6"
          >
            Bộ Sưu Tập
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-body-md text-stone-200 max-w-2xl mx-auto leading-relaxed"
          >
            Mỗi tạo tác là một bản thể duy nhất, mang trong mình dấu ấn của lửa, của đất và của thời gian.
            Khám phá những hiện diện tĩnh lặng, sẵn sàng hoà vào nhịp sống thường nhật của bạn.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-container-max mx-auto px-6 md:px-margin-edge py-16 md:py-24">

        {/* Category Tabs */}
        <motion.div
          className="flex justify-center flex-wrap gap-6 md:gap-12 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`font-label-caps uppercase tracking-[0.2em] text-[10px] md:text-xs transition-all duration-500 pb-2 border-b ${activeCategory === cat
                ? 'border-stone-800 text-stone-800 dark:border-stone-200 dark:text-stone-200'
                : 'border-transparent text-stone-400 hover:text-stone-600 dark:hover:text-stone-300'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Sub-Category Tabs */}
        <div className="h-16 md:h-20 flex justify-center items-start pt-4 md:pt-6 mb-4 md:mb-8">
          <AnimatePresence mode="wait">
            {(activeCategory === 'Thường Nhật' || activeCategory === 'Mỹ Thực') && (
              <motion.div
                key="sub-menu"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex justify-center flex-wrap gap-4 md:gap-8"
              >
                {subCategories.map(subCat => (
                  <button
                    key={subCat}
                    onClick={() => setActiveSubCategory(subCat)}
                    className={`font-label-caps uppercase tracking-[0.15em] text-[9px] md:text-[10px] transition-all duration-300 pb-1 border-b ${activeSubCategory === subCat
                      ? 'border-stone-500 text-stone-600 dark:border-stone-400 dark:text-stone-300'
                      : 'border-transparent text-stone-400/60 hover:text-stone-500 dark:text-stone-500 dark:hover:text-stone-400'
                      }`}
                  >
                    {subCat}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Grid */}
        <div className="min-h-[50vh] md:min-h-[60vh] w-full">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <span className="font-label-caps tracking-[0.2em] uppercase text-stone-400">Đang tĩnh tại...</span>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex justify-center items-center h-64 text-center">
              <p className="font-body-md text-stone-500">Không tìm thấy tạo tác nào trong danh mục này.</p>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8 md:gap-gutter"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              key={`${activeCategory}-${activeSubCategory}`}
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={fadeInUp}
                  className="flex flex-col group cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <div className="w-full aspect-[4/5] mb-6 overflow-hidden relative bg-surface-container">
                    <img
                      alt={product.name}
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                      src={product.image || 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800'}
                    />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-700"></div>

                    {/* Subtle hover overlay button */}
                    <div className="absolute bottom-0 left-0 w-full p-4 flex justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                      <button className="bg-surface/90 backdrop-blur-sm text-on-surface px-6 py-3 font-label-caps text-[10px] tracking-widest uppercase hover:bg-on-surface hover:text-surface transition-colors duration-300 w-full sm:w-auto">
                        Chi Tiết
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <span className="text-stone-400 font-label-caps uppercase tracking-widest text-[10px] mb-2">{product.category || 'Gốm Sứ'}</span>
                    <h3 className="font-headline-md text-xl md:text-2xl text-primary mb-2 line-clamp-1">{product.name}</h3>
                    <span className="font-body-md text-on-surface-variant">{formatPrice(product.price)}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-8 md:py-10 bg-stone-50 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 font-serif text-[10px] tracking-widest uppercase transition-all duration-500">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-margin-edge max-w-container-max mx-auto w-full gap-3 md:gap-0">
          <div className="text-stone-400 dark:text-stone-500 hover:text-stone-800 cursor-default transition-colors duration-500 text-center md:text-left">
            © CAT CERAMICS. VẺ ĐẸP CỦA SỰ KHÔNG HOÀN HẢO.
          </div>
          <div className="flex items-center gap-1 opacity-70 text-stone-400 dark:text-stone-500 text-center md:text-right">
            Bản quyền thuộc về
            <a
              href="https://zalo.me/0813786980"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-800 dark:hover:text-stone-300 transition-colors duration-300 underline underline-offset-4 font-bold tracking-[0.25em] ml-1"
            >
              infi.soft
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CollectionPage;
