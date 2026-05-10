import React from 'react';
import { motion } from 'framer-motion';

const heroImg = '/assets/wabi_hero.png';
const fireImg = '/assets/wabi_fire.png';
const handsImg = '/assets/wabi_hands.png';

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

const PhilosophyPage = () => {
  return (
    <div className="bg-surface min-h-screen overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Wabi Sabi Ceramic Texture"
            className="w-full h-full object-cover grayscale-[20%] opacity-80"
          />
          <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
        </div>

        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >

          <motion.h1 variants={fadeInUp} className="font-display text-5xl md:text-7xl lg:text-[100px] text-stone-50 leading-none mb-8">
            Vẻ Đẹp Của<br />Sự Không Hoàn Hảo
          </motion.h1>
        </motion.div>
      </section>

      {/* Intro Text */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="font-body-lg text-2xl md:text-3xl text-stone-800 dark:text-stone-300 leading-relaxed font-light"
          >
            "Chúng tôi không đi tìm sự sắc sảo của công Nghiệp. Chúng tôi tôn vinh những vệt men chảy, những dáng hình bất đối xứng, và những vết rạn thời gian."
          </motion.p>
        </div>
      </section>

      {/* Section: The Imperfection */}
      <section className="py-16 md:py-32 px-6">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="aspect-[4/5] bg-stone-200 overflow-hidden"
            >
              <img
                src={fireImg}
                alt="Imperfect Details"
                className="w-full h-full object-cover grayscale-[10%]"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="flex flex-col justify-center"
            >
              <motion.span variants={fadeInUp} className="font-label-caps tracking-[0.25em] text-[10px] text-stone-400 uppercase mb-4">01 — Chấp Nhận</motion.span>
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-5xl text-stone-800 dark:text-stone-100 mb-8">Dấu Ấn Của Lửa</motion.h2>
              <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mb-8"></motion.div>
              <motion.p variants={fadeInUp} className="font-body-md text-stone-600 dark:text-stone-400 leading-loose text-justify">
                Wabi-Sabi dạy chúng ta cách nhìn nhận vẻ đẹp trong sự vô thường. Trong lò nung 1280 độ C, tro bụi, khói và nhiệt độ tương tác với nhau một cách ngẫu nhiên để tạo ra hiệu ứng hỏa biến. Không có hai tác phẩm nào giống nhau hoàn toàn. Mỗi chấm nhỏ, mỗi sự pha trộn màu sắc đều là một cái bắt tay duy nhất giữa nghệ nhân và tự nhiên.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section: The Process */}
      <section className="py-16 md:py-32 px-6 bg-stone-100 dark:bg-stone-900/50">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center flex-col-reverse md:flex-row-reverse">

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="aspect-square md:aspect-[4/5] bg-stone-200 overflow-hidden"
            >
              <img
                src={handsImg}
                alt="Artisan Process"
                className="w-full h-full object-cover grayscale-[20%]"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="flex flex-col justify-center"
            >
              <motion.span variants={fadeInUp} className="font-label-caps tracking-[0.25em] text-[10px] text-stone-400 uppercase mb-4">02 — Giao Hòa</motion.span>
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-5xl text-stone-800 dark:text-stone-100 mb-8">Đất, Nước & Bàn Tay</motion.h2>
              <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mb-8"></motion.div>
              <motion.p variants={fadeInUp} className="font-body-md text-stone-600 dark:text-stone-400 leading-loose text-justify">
                Những tuyệt tác được Cat Ceramics tuyển chọn đều làm từ nguồn đất sét tự nhiên nguyên bản Nhật Bản. Quá trình tạo hình diễn ra chậm rãi trên bàn xoay thủ công dưới đôi bàn tay của các nghệ nhân truyền thống. Đó không phải là việc áp đặt hình khối lên nắm đất, mà là cuộc đối thoại tĩnh lặng, nơi người thợ lắng nghe vật liệu để tìm ra dáng vẻ tự nhiên nhất của nó.
              </motion.p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section: Daily Ritual */}
      <section className="py-24 md:py-40 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className="font-label-caps tracking-[0.25em] text-[10px] text-stone-400 uppercase mb-4 block">03 — Tĩnh Tại</motion.span>
            <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-4xl text-stone-800 dark:text-stone-100 mb-8">Hiện Diện Trong Thường Nhật</motion.h2>
            <motion.p variants={fadeInUp} className="font-body-md text-stone-600 dark:text-stone-400 leading-loose mb-12">
              Gốm không chỉ để trưng bày. Đỉnh cao của nghệ thuật làm gốm là khi tác phẩm hòa mình vào đời sống. Là cảm giác đầm tay khi nâng một chén trà sớm. Là sự tôn vẹn khoảng không khi chứa đựng những tinh hoa của ẩm thực. Cat Ceramics mang sự tĩnh tại vào không gian sống của bạn.
            </motion.p>
          </motion.div>
        </div>
      </section>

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

export default PhilosophyPage;
