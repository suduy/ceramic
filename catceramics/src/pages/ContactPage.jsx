import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
const contactHeroImg = '/assets/contact_hero.png';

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

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-surface min-h-screen flex flex-col overflow-hidden">

      <div className="flex-1">
        {/* Split Section */}
        <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-6 md:px-margin-edge max-w-container-max mx-auto min-h-[85vh] flex flex-col justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">

            {/* Left: Info & Image */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col"
            >
              <motion.span variants={fadeInUp} className="font-label-caps tracking-[0.25em] text-[10px] text-stone-400 uppercase mb-4">Kết Nối</motion.span>
              <motion.h1 variants={fadeInUp} className="font-headline-lg text-4xl md:text-6xl text-stone-800 dark:text-stone-100 mb-8 leading-tight">Ghé Thăm<br />Cat Ceramics</motion.h1>

              <motion.div variants={fadeInUp} className="aspect-square md:aspect-[4/3] overflow-hidden mb-12">
                <img
                  src={contactHeroImg}
                  alt="Zen Ceramic Cup"
                  className="w-full h-full object-cover grayscale-[20%]"
                />
              </motion.div>

              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-8 font-body-md text-stone-600 dark:text-stone-400">
                <div>
                  <h4 className="font-label-caps uppercase tracking-widest text-[10px] text-stone-800 dark:text-stone-200 mb-3">Địa Chỉ</h4>
                  <p className="leading-relaxed">123 Đường Sứ Thô<br />Phường Thảo Điền<br />Quận 2, TP. Hồ Chí Minh</p>
                </div>
                <div>
                  <h4 className="font-label-caps uppercase tracking-widest text-[10px] text-stone-800 dark:text-stone-200 mb-3">Giờ Mở Cửa</h4>
                  <p className="leading-relaxed">Thứ Ba - Chủ Nhật<br />10:00 - 19:00<br />(Đóng cửa Thứ Hai)</p>
                </div>
                <div>
                  <h4 className="font-label-caps uppercase tracking-widest text-[10px] text-stone-800 dark:text-stone-200 mb-3">Điện Thoại / Zalo</h4>
                  <p className="leading-relaxed">0813 786 980</p>
                </div>
                <div>
                  <h4 className="font-label-caps uppercase tracking-widest text-[10px] text-stone-800 dark:text-stone-200 mb-3">Email</h4>
                  <p className="leading-relaxed">hello@catceramics.vn</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col bg-stone-50 dark:bg-stone-900/50 p-8 md:p-16 border border-stone-200 dark:border-stone-800"
            >
              <motion.h3 variants={fadeInUp} className="font-headline-md text-3xl text-stone-800 dark:text-stone-100 mb-6">Để Lại Lời Nhắn</motion.h3>
              <motion.div variants={fadeInUp} className="w-12 h-px bg-stone-300 mb-10"></motion.div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 border border-stone-800 dark:border-stone-200 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-800 dark:text-stone-200">
                    <Check size={24} />
                  </div>
                  <h3 className="font-headline-md text-2xl text-stone-800 dark:text-stone-100 mb-4">Đã Gửi Thành Công</h3>
                  <p className="font-body-md text-stone-600 dark:text-stone-400">
                    Cảm ơn bạn đã để lại lời nhắn. Chúng tôi sẽ phản hồi lại trong thời gian sớm nhất.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                >
                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Tên Của Bạn *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans"
                    />
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label className="block font-label-caps text-[10px] uppercase tracking-widest text-stone-500 mb-3">Nội Dung Lời Nhắn</label>
                    <textarea
                      rows="5"
                      required
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Chia sẻ với chúng tôi mong muốn của bạn..."
                      className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-stone-800 dark:focus:border-stone-200 transition-colors font-sans resize-none"
                    ></textarea>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="mt-4">
                    <button type="submit" className="w-full bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 py-5 font-label-caps text-[10px] uppercase tracking-[0.2em] hover:bg-stone-800 dark:hover:bg-stone-300 transition-colors duration-500">
                      Gửi Lời Nhắn
                    </button>
                  </motion.div>
                </motion.form>
              )}
            </motion.div>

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

export default ContactPage;
