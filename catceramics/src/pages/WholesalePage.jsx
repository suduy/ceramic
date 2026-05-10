import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
const wholesaleHeroImg = '/assets/wholesale_hero.png';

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

const WholesalePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Real implementation would send to backend
  };

  return (
    <div className="bg-surface min-h-screen flex flex-col overflow-hidden">

      <div className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center pt-20">
          <div className="absolute inset-0 z-0">
            <img
              src={wholesaleHeroImg}
              alt="Fine Dining Ceramics"
              className="w-full h-full object-cover grayscale-[20%] opacity-90"
            />
            <div className="absolute inset-0 bg-stone-900/50 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
          </div>

          <motion.div
            className="relative z-10 text-center px-6 max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className="font-label-caps uppercase tracking-[0.3em] text-[10px] md:text-xs text-stone-300 block mb-6">
              Giải Pháp Đối Tác
            </motion.span>
            <motion.h1 variants={fadeInUp} className="font-display text-5xl md:text-7xl lg:text-[80px] text-stone-50 leading-tight mb-8">
              Bản Sắc Ẩm Thực<br />Cao Cấp
            </motion.h1>
          </motion.div>
        </section>

        {/* Intro Text */}
        <section className="py-20 md:py-32 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="font-body-lg text-xl md:text-2xl text-stone-800 dark:text-stone-300 leading-relaxed font-light"
            >
              Cung cấp giải pháp gốm sứ độc bản nhập khẩu từ Nhật Bản dành riêng cho các không gian Fine Dining, khách sạn 5 sao, cũng như các đại lý sỉ và cửa hàng phong cách sống (lifestyle store). Sự thô mộc của gốm là phông nền tĩnh tại nhất để tôn vinh nghệ thuật và không gian.
            </motion.p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 md:py-24 px-6 bg-stone-100 dark:bg-stone-900/30">
          <div className="max-w-container-max mx-auto">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 border border-stone-800 dark:border-stone-200 rounded-full flex items-center justify-center mb-6">
                  <span className="font-display text-2xl text-stone-800 dark:text-stone-200">01</span>
                </div>
                <h3 className="font-headline-md text-2xl text-stone-800 dark:text-stone-100 mb-4">Tuyển Chọn Cấu Trúc</h3>
                <p className="font-body-md text-stone-600 dark:text-stone-400 leading-relaxed">
                  Tư vấn các set bát dĩa phù hợp với concept ẩm thực của nhà hàng, hoặc xây dựng danh mục bán lẻ tối ưu dành riêng cho đại lý của bạn.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 border border-stone-800 dark:border-stone-200 rounded-full flex items-center justify-center mb-6">
                  <span className="font-display text-2xl text-stone-800 dark:text-stone-200">02</span>
                </div>
                <h3 className="font-headline-md text-2xl text-stone-800 dark:text-stone-100 mb-4">Nhập Khẩu Chính Ngạch</h3>
                <p className="font-body-md text-stone-600 dark:text-stone-400 leading-relaxed">
                  Cung cấp đầy đủ giấy tờ chứng nhận xuất xứ (CO, CQ). Gốm sứ được nhập khẩu trực tiếp từ các lò gốm lâu đời tại Nhật Bản.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 border border-stone-800 dark:border-stone-200 rounded-full flex items-center justify-center mb-6">
                  <span className="font-display text-2xl text-stone-800 dark:text-stone-200">03</span>
                </div>
                <h3 className="font-headline-md text-2xl text-stone-800 dark:text-stone-100 mb-4">Chiết Khấu Sỉ & Đặc Quyền</h3>
                <p className="font-body-md text-stone-600 dark:text-stone-400 leading-relaxed">
                  Chính sách giá buôn (wholesale) linh hoạt và mức chiết khấu thương mại tốt nhất dành cho đối tác F&B lẫn các đại lý phân phối sỉ.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-24 md:py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center mb-16"
            >
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-3xl md:text-5xl text-stone-800 dark:text-stone-100 mb-6">Liên Hệ Hợp Tác</motion.h2>
              <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mx-auto mb-6"></motion.div>
              <motion.p variants={fadeInUp} className="font-body-md text-stone-600 dark:text-stone-400">
                Hãy để lại thông tin, đội ngũ Cat Ceramics sẽ liên hệ tư vấn giải pháp gốm sứ phù hợp nhất với không gian của bạn.
              </motion.p>
            </motion.div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-12 text-center"
              >
                <div className="w-16 h-16 border border-stone-800 dark:border-stone-200 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-800 dark:text-stone-200">
                  <Check size={24} />
                </div>
                <h3 className="font-headline-md text-2xl text-stone-800 dark:text-stone-100 mb-4">Đã Gửi Thành Công</h3>
                <p className="font-body-md text-stone-600 dark:text-stone-400">
                  Cảm ơn bạn đã quan tâm. Chúng tôi sẽ sớm liên hệ lại qua email hoặc số điện thoại bạn đã cung cấp.
                </p>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="flex flex-col gap-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Tên Người Liên Hệ *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </motion.div>
                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Tên Nhà Hàng / Doanh Nghiệp</label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={e => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Số Điện Thoại *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </motion.div>
                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Email Liên Hệ *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </motion.div>
                </div>

                <motion.div variants={fadeInUp}>
                  <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Concept / Nhu Cầu Nhập Sỉ</label>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="VD: Chúng tôi muốn nhập sỉ gốm cho cửa hàng decor, hoặc tìm set bát dĩa cho menu Omakase..."
                    className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans resize-none"
                  ></textarea>
                </motion.div>

                <motion.div variants={fadeInUp} className="text-center mt-8">
                  <button type="submit" className="inline-block bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 px-12 py-5 font-label-caps text-[10px] uppercase tracking-[0.2em] hover:bg-stone-800 dark:hover:bg-stone-300 transition-colors duration-500">
                    Gửi Yêu Cầu
                  </button>
                </motion.div>
              </motion.form>
            )}
          </div>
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

export default WholesalePage;
