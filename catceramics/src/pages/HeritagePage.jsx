import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const kilnImg = '/assets/heritage_kiln.png';
const toolsImg = '/assets/heritage_tools.png';
const shelfImg = '/assets/heritage_shelf.png';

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

const HeritagePage = () => {
  return (
    <div className="bg-surface min-h-screen flex flex-col overflow-hidden">

      <div className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center pt-20">
          <div className="absolute inset-0 z-0">
            <img
              src={kilnImg}
              alt="Anagama Kiln"
              className="w-full h-full object-cover grayscale-[10%] opacity-80"
            />
            <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
          </div>

          <motion.div
            className="relative z-10 text-center px-6 max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeInUp} className="font-display text-5xl md:text-7xl lg:text-[100px] text-stone-50 leading-none mb-8">
              Di Sản<br />Từ Nhật Bản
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
              "Cat Ceramics tự hào là đơn vị nhập khẩu chính ngạch, là nhịp cầu nối liền nghệ thuật gốm sứ thủ công thượng thặng của Nhật Bản với không gian sống Việt."
            </motion.p>
          </div>
        </section>

        {/* Section 1: The Tools */}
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
                  src={toolsImg}
                  alt="Traditional Pottery Tools"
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
                <motion.span variants={fadeInUp} className="font-label-caps tracking-[0.25em] text-[10px] text-stone-400 uppercase mb-4">Nguồn Cội</motion.span>
                <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-5xl text-stone-800 dark:text-stone-100 mb-8">Tinh Hoa Nghệ Nhân</motion.h2>
                <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mb-8"></motion.div>
                <motion.p variants={fadeInUp} className="font-body-md text-stone-600 dark:text-stone-400 leading-loose text-justify">
                  Đằng sau mỗi tạo tác là hàng ngàn giờ lao động tĩnh lặng tại các xưởng gốm lâu đời mang đậm tính lịch sử. Với sứ mệnh lan tỏa nét đẹp nghệ thuật thủ công, Cat Ceramics mang những tinh hoa gốm sứ ấy về Việt Nam thông qua quy trình nhập khẩu chính ngạch 100%. Mỗi tác phẩm khi đến tay bạn đều mang trong mình bảo chứng tuyệt đối cho chất lượng và di sản văn hóa nguyên bản của xứ sở Phù Tang.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 2: The Shelf */}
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
                  src={shelfImg}
                  alt="Pottery Studio Shelves"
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
                <motion.span variants={fadeInUp} className="font-label-caps tracking-[0.25em] text-[10px] text-stone-400 uppercase mb-4">Hành Trình</motion.span>
                <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-5xl text-stone-800 dark:text-stone-100 mb-8">Hành Trình Vượt Biển</motion.h2>
                <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mb-8"></motion.div>
                <motion.p variants={fadeInUp} className="font-body-md text-stone-600 dark:text-stone-400 leading-loose text-justify">
                  Từ những kệ gỗ hong khô tại các xưởng gốm ẩn mình vùng nông thôn Nhật Bản, mỗi chiếc chén, dĩa, tô đều được đóng gói tỉ mỉ và trải qua hành trình vượt biển cẩn trọng để đến Việt Nam. Chúng tôi cam kết gìn giữ trọn vẹn câu chuyện và linh hồn của sản phẩm, trao tận tay bạn những tinh hoa gốm sứ nguyên sơ nhất.
                </motion.p>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 md:py-32 px-6 flex flex-col items-center justify-center text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.h2 variants={fadeInUp} className="font-headline-lg text-2xl md:text-4xl text-stone-800 dark:text-stone-100 mb-8">Trải Nghiệm Sự Tĩnh Tại</motion.h2>
            <motion.div variants={fadeInUp}>
              <Link to="/collection" className="inline-block border border-stone-800 dark:border-stone-200 text-stone-800 dark:text-stone-200 px-8 py-4 font-label-caps text-[10px] uppercase tracking-[0.2em] hover:bg-stone-800 hover:text-stone-50 dark:hover:bg-stone-200 dark:hover:text-stone-900 transition-colors duration-500">
                Khám Phá Bộ Sưu Tập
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

export default HeritagePage;
