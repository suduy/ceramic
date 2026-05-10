import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();

  // Scroll to top when product loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface pt-[140px] flex justify-center">
        <span className="font-label-caps tracking-[0.2em] uppercase text-stone-400">Đang tĩnh tại...</span>
      </div>
    );
  }

  const product = products.find(p => p.id.toString() === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-surface pt-[140px] flex flex-col items-center">
        <p className="font-body-md text-stone-500 mb-8">Không tìm thấy tạo tác.</p>
        <button onClick={() => navigate('/collection')} className="font-label-caps uppercase tracking-widest text-[10px] border-b border-stone-800 pb-1 hover:text-stone-500 transition-colors">
          Trở về Bộ Sưu Tập
        </button>
      </div>
    );
  }

  return (
    <div className="pt-[100px] md:pt-[140px] overflow-hidden min-h-screen bg-surface flex flex-col">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-edge flex-1 w-full pb-24 md:pb-section-gap">
        
        {/* Back Link */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <button 
            onClick={() => navigate('/collection')}
            className="flex items-center gap-2 text-stone-400 hover:text-stone-800 transition-colors font-label-caps uppercase tracking-widest text-[9px]"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Trở về
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 lg:gap-32 items-start">
          
          {/* Left: Image View */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full aspect-[4/5] bg-surface-container relative group overflow-hidden"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-[1.02]"
            />
          </motion.div>

          {/* Right: Product Details */}
          <motion.div 
            className="flex flex-col pt-4 md:pt-12"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="font-label-caps text-[10px] tracking-[0.25em] text-stone-400 uppercase">
                {product.category} {product.subCategory ? `• ${product.subCategory}` : ''}
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="font-headline-lg text-4xl md:text-5xl text-primary mb-6 leading-tight">
              {product.name}
            </motion.h1>
            
            <motion.div variants={fadeInUp} className="mb-10">
              <span className="font-body-md text-xl text-stone-600">{formatPrice(product.price)}</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mb-10"></motion.div>

            <motion.p variants={fadeInUp} className="font-body-md text-on-surface-variant leading-relaxed mb-12 max-w-lg text-justify">
              {product.description}
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col gap-4 mb-16">
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-stone-900 text-stone-50 py-5 font-label-caps uppercase tracking-[0.2em] text-[10px] hover:bg-stone-800 transition-colors duration-500"
              >
                Lưu Vào Túi
              </button>
            </motion.div>

            {/* Accordions - only render if product has content for that field */}
            {(product.artSpecs || product.materials || product.care) && (
              <motion.div variants={fadeInUp} className="border-t border-stone-200">
                {[
                  { key: 'artSpecs',  label: 'Thông Số Nghệ Thuật' },
                  { key: 'materials', label: 'Vật Liệu & Men' },
                  { key: 'care',      label: 'Chăm Sóc' },
                ].filter(item => product[item.key]).map(item => (
                  <details key={item.key} className="group border-b border-stone-200 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-center justify-between py-6 font-label-caps uppercase tracking-widest text-[10px] text-stone-800">
                      {item.label}
                      <span className="transition duration-300 group-open:-rotate-180">
                        <ChevronDown size={14} strokeWidth={1} />
                      </span>
                    </summary>
                    <div className="pb-6 font-body-md text-stone-500 text-sm leading-relaxed whitespace-pre-line">
                      {product[item.key]}
                    </div>
                  </details>
                ))}
              </motion.div>
            )}

          </motion.div>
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

export default ProductDetailPage;
