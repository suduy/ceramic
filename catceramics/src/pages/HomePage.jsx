import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
const logo = '/assets/logo.png';
const myThucPlate = '/assets/my_thuc_plate.png';
const thuongNhatRestaurant = '/assets/thuong_nhat_restaurant.png';
const homeHeroImg = '/assets/home_hero.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const HomePage = () => {
  return (
    <div className="bg-surface min-h-screen flex flex-col overflow-hidden">
      <div className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[90vh] md:h-screen flex items-center justify-center pt-20">
          <div className="absolute inset-0 z-0">
            <img
              src={homeHeroImg}
              alt="Cat Ceramics Hero"
              className="w-full h-full object-cover grayscale-[10%] opacity-90"
            />
            <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
          </div>

          <motion.div
            className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className="font-label-caps uppercase tracking-[0.3em] text-[10px] md:text-xs text-stone-300 block mb-6">
              Cat Ceramics
            </motion.span>
            <motion.h1 variants={fadeInUp} className="font-display text-5xl md:text-7xl lg:text-[110px] text-stone-50 leading-none mb-8">
              Sự Tĩnh Lặng<br />Của Hình Khối
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-body-lg text-lg md:text-2xl text-stone-200 max-w-2xl mx-auto px-4 md:px-0 font-light">
              Những tạo tác gốm sứ độc bản tôn vinh nét đẹp nguyên sơ và Nghi  thức sống đương đại.
            </motion.p>
          </motion.div>

          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-400 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-label-caps">Khám Phá</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ArrowDown size={16} strokeWidth={1.5} />
            </motion.div>
          </motion.div>
        </section>

        {/* The Philosophy Section */}
        <section className="py-24 md:py-section-gap px-6 md:px-margin-edge bg-surface-container-low">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-gutter items-center">
            <motion.div
              className="md:col-span-5 md:col-start-2 overflow-hidden"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <img
                alt="Raw Clay"
                className="w-full aspect-square object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWNq3LhGqpjBUHfxYGmpC5Zf1AZzyLMWkcPhMAkwb9fruhnFraomgZUh7_tNWn6KpN3d8aVOlh-arjbmQRtyBPlWW8EmF-dnbj9NkSSHbZEXXRkXuE_RY1N75-Oh6gOrysXLyjZMOW-WfONkLvokAOvKGpUvLk3kbDBpvFCcIZqgJQVksuvBzF9s6FlCEte3ekS_AtJgu2FuTZXRNMKzDSz11O_IWe1_JLodqvzAiccMk8S_-XJ8iII_uHICYX6gcuGe69pM1fd2w"
              />
            </motion.div>
            <motion.div
              className="md:col-span-4 md:col-start-8 flex flex-col justify-center text-center md:text-left"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-headline-lg text-primary mb-6 md:mb-8">Triết Lý</motion.h2>
              <motion.p variants={fadeInUp} className="font-body-md text-base md:text-body-md text-on-surface-variant mb-6 leading-relaxed">
                Trong khoảng không giữa tạo tác và người Nghi lãm tồn tại 'Ma' — một nhịp nghỉ, một sự trống rỗng thổi hồn vào hình khối. Hành trình của chúng tôi là sự khám phá vẻ đẹp tĩnh lặng ấy.
              </motion.p>
              <motion.p variants={fadeInUp} className="font-body-md text-base md:text-body-md text-on-surface-variant leading-relaxed">
                Chúng tôi tôn vinh vẻ đẹp của sự không hoàn hảo, để cá tính tự nhiên của đất và lửa dẫn dắt hình hài cuối cùng. Từng vết rạn, từng vệt men không đều màu đều là minh chứng cho sức sống của tạo tác.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Featured Categories Grid */}
        <section className="py-24 md:py-section-gap px-6 md:px-margin-edge">
          <div className="max-w-container-max mx-auto">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-gutter"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              {/* Card 1 */}
              <motion.div variants={fadeInUp} className="flex flex-col group cursor-pointer">
                <div className="w-full aspect-[3/4] mb-6 overflow-hidden relative">
                  <img
                    alt="Ceremonial"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaR9Ii2brYtU5hOa_UBFAaxyk9L2qhg6gGLdpqGvrSYqQT_SiHhxT_GO77ND3_lRKlN43LHJJUmtRTtU7jEJ0yDmA9CvBF0GKsLNMB-LSL6V81y8e7XSro9u-kgjS4RN4Rcwrczgbx12XxliDiIldXCQNwkjHSxqgtVZDIjTX-2650pnlS98s50XzvFFC9W9ajAPUshlNJkDKblL14TxEjeB7VCcyatG9GtdYR8HTO-X-xCJxIUO0L-WQaHc2B0jJdDOhhETmXkhs"
                  />
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors duration-700"></div>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary text-center">Nghi  Trà</h3>
                <span className="text-center text-stone-400 font-label-caps uppercase tracking-widest text-[10px] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Khám Phá</span>
              </motion.div>
              {/* Card 2 */}
              <motion.div variants={fadeInUp} className="flex flex-col group cursor-pointer md:mt-24">
                <div className="w-full aspect-[3/4] mb-6 overflow-hidden relative">
                  <img
                    alt="Thường Nhật"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    src={thuongNhatRestaurant}
                  />
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors duration-700"></div>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary text-center">Thường Nhật</h3>
                <span className="text-center text-stone-400 font-label-caps uppercase tracking-widest text-[10px] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Khám Phá</span>
              </motion.div>
              {/* Card 3 */}
              <motion.div variants={fadeInUp} className="flex flex-col group cursor-pointer">
                <div className="w-full aspect-[3/4] mb-6 overflow-hidden relative">
                  <img
                    alt="Mỹ Thực"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    src={myThucPlate}
                  />
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors duration-700"></div>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary text-center">Mỹ Thực</h3>
                <span className="text-center text-stone-400 font-label-caps uppercase tracking-widest text-[10px] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Khám Phá</span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Atelier Stories Section */}
        <section className="py-24 md:py-section-gap overflow-hidden">
          <motion.div
            className="w-full h-[400px] md:h-[614px] relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.img
              alt="Master Potter"
              className="w-full h-full object-cover grayscale-[30%]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEb-99SWcNY8v_-HyKWBtKdZ21GIwnjbr9rOrckzCFuKkm_O3jvgte73CXtAaUOOwrABt-lg5xXU16ozF_KSed5-yfHtVq1l4OBYD9C1UJn7k9hSxUbpMmNm8L-hm4dxJi7AtAHyIcRxsFB6wa63KSik-5Rzz6AA_HUVM_KKNfrpUZRY6lCMK1TLW-SEu2jtOy28d1GzSLmiW8yyazLYOyYq7CC5IxzLo6rozeXqqQbSPMnD8y7vQ-l65C5e9I9Wd8WmnNSPnmF6E"
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6 md:p-8">
              <motion.h2
                variants={fadeInUp}
                className="font-display text-2xl md:text-display text-white text-center max-w-4xl tracking-wide drop-shadow-lg"
              >
                Nung chảy từ ngọn lửa của những lò gốm huyền thoại.
              </motion.h2>
            </div>
          </motion.div>
        </section>

        {/* Wholesale Call to Action */}
        <section className="py-24 md:py-section-gap px-6 md:px-margin-edge bg-surface-container-high flex flex-col items-center justify-center text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col items-center w-full"
          >
            <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-headline-lg text-primary mb-6 md:mb-8">Đồng Hành Cùng Cat Ceramics</motion.h2>
            <motion.div variants={fadeInUp}>
              <Link
                to="/wholesale"
                className="inline-block w-full md:w-auto border border-stone-800 text-stone-800 px-6 md:px-10 py-4 md:py-5 font-label-caps text-[10px] md:text-label-caps uppercase tracking-[0.2em] hover:bg-stone-800 hover:text-stone-50 transition-all duration-700 ease-in-out cursor-pointer"
              >
                Trở Thành Đối Tác
              </Link>
            </motion.div>
          </motion.div>
        </section>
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

export default HomePage;
