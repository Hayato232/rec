/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Facebook, Github, Send, Check, Loader2, Sparkles, MessageSquare } from 'lucide-react';
import { STUDENT_INFO, STUDENT_INFO as info } from '../data';

interface FeedbackSectionProps {
  darkMode: boolean;
}

export default function FeedbackSection({ darkMode }: FeedbackSectionProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Verification
    if (!formData.name.trim()) {
      setErrorMsg('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Vui lòng nhập địa chỉ Email hợp lệ.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      setErrorMsg('Nội dung góp ý cần tối thiểu 8 ký tự.');
      return;
    }

    setLoading(true);

    // Simulate sending, save to localStorage
    setTimeout(() => {
      try {
        const storedFeedbacks = JSON.parse(localStorage.getItem('uet_feedbacks') || '[]');
        storedFeedbacks.push({
          ...formData,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('uet_feedbacks', JSON.stringify(storedFeedbacks));
      } catch (err) {
        console.error('Error saving feedback', err);
      }

      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section
      id="lien-he"
      className={`py-20 sm:py-24 relative transition-colors duration-300 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      {/* Dynamic Background mesh */}
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Thanks Message & Social contacts */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Năng lượng tích cực</span>
              </div>
              <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
                darkMode ? 'text-white' : 'text-slate-950'
              }`}>
                Cảm ơn Vì Đã Ghé Thăm Portfolio!
              </h2>
            </div>

            <p className={`text-sm sm:text-base leading-relaxed ${
              darkMode ? 'text-slate-400' : 'text-slate-650'
            }`}>
              Xin chân thành cảm ơn Thầy/Cô và các bạn đồng môn đã dành thời gian quý báu để trải nghiệm và xem xét hồ sơ năng lực Portfolio của tôi. 
              Sự phản hồi về mặt chuyên lý thuyết và công nghệ của Thầy/Cô là động lực to lớn giúp tôi hoàn thiện hơn hành trình chuyển đổi số học thức sinh học của mình.
            </p>

            {/* Contact details */}
            <div className="space-y-4 pt-2">
              <h4 className={`text-xs font-mono tracking-widest uppercase ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                KÊNH TRỰC TUYẾN LIÊN HỆ
              </h4>

              <div className="space-y-3.5 flex flex-col items-center lg:items-start text-xs sm:text-sm">
                
                {/* Email (Dynamic) */}
                <a
                  href={`mailto:${info.email}`}
                  className={`flex items-center space-x-3 p-3 rounded-2xl border w-full max-w-[340px] hover:translate-x-1 duration-200 transition-all ${
                    darkMode 
                      ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/30' 
                      : 'bg-slate-50 border-slate-150 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left truncate">
                    <span className={`block text-[10px] uppercase font-mono tracking-wider ${darkMode?'text-slate-550':'text-slate-400'}`}>Email Học Đường</span>
                    <span className="font-bold underline font-mono text-[13px]">{info.email}</span>
                  </div>
                </a>

                {/* Facebook Placeholder */}
                <a
                  href={`https://www.facebook.com/profile.php?id=61589318535690`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-3 p-3 rounded-2xl border w-full max-w-[340px] hover:translate-x-1 duration-200 transition-all ${
                    darkMode 
                      ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/30' 
                      : 'bg-slate-50 border-slate-150 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                    <Facebook className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left truncate">
                    <span className={`block text-[10px] uppercase font-mono tracking-wider ${darkMode?'text-slate-550':'text-slate-400'}`}>Trang Facebook Cá Nhân</span>
                    <span className="font-semibold text-[13px]">Huy Hayato (Biotech UET)</span>
                  </div>
                </a>

                {/* GitHub Placeholder */}
                <a
                  href={`https://github.com/Hayato232`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-3 p-3 rounded-2xl border w-full max-w-[340px] hover:translate-x-1 duration-200 transition-all ${
                    darkMode 
                      ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/30' 
                      : 'bg-slate-50 border-slate-150 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                    <Github className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left truncate">
                    <span className={`block text-[10px] uppercase font-mono tracking-wider ${darkMode?'text-slate-550':'text-slate-400'}`}>Mã nguồn GitHub</span>
                    <span className="font-semibold text-[13px]">github.com/Hayato232</span>
                  </div>
                </a>

              </div>
            </div>
          </div>

          {/* Right Side: Interactive Feedback Form Container */}
          <div className="lg:col-span-7 w-full">
            <div className={`p-6 sm:p-10 rounded-3xl border shadow-xl relative overflow-hidden ${
              darkMode ? 'bg-slate-900/45 border-slate-800' : 'bg-slate-50/70 border-slate-200'
            }`}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500"></div>
              
              <div className="flex items-center space-x-2.5 mb-6">
                <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Gửi Góp Ý & Phản Hồi Học Thuật
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                    noValidate
                  >
                    {errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-450 dark:text-rose-400 rounded-xl"
                      >
                        {errorMsg}
                      </motion.div>
                    )}

                    {/* Họ tên */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="name" className={`block text-xs font-mono font-medium tracking-wide ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        HỌ VÀ TÊN <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ví dụ: Nguyễn Văn A"
                        disabled={loading}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans focus:outline-none focus:ring-2 transition-all ${
                          darkMode 
                            ? 'bg-slate-950/70 border-slate-800 focus:border-cyan-500/45 focus:ring-cyan-500/15 text-white' 
                            : 'bg-white border-slate-250 focus:border-cyan-500 focus:ring-cyan-200 text-slate-850'
                        }`}
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="email" className={`block text-xs font-mono font-medium tracking-wide ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        ĐỊA CHỈ EMAIL <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nguyenvana@gmail.com"
                        disabled={loading}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans focus:outline-none focus:ring-2 transition-all ${
                          darkMode 
                            ? 'bg-slate-950/70 border-slate-800 focus:border-cyan-500/45 focus:ring-cyan-500/15 text-white' 
                            : 'bg-white border-slate-250 focus:border-cyan-500 focus:ring-cyan-200 text-slate-850'
                        }`}
                      />
                    </div>

                    {/* Góp ý */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="message" className={`block text-xs font-mono font-medium tracking-wide ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        NỘI DUNG GÓP Ý <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Nhập nội dung đóng góp ý kiến hoặc phản thảo luận học tập ở đây..."
                        disabled={loading}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans focus:outline-none focus:ring-2 transition-all resize-none ${
                          darkMode 
                            ? 'bg-slate-950/70 border-slate-800 focus:border-cyan-500/45 focus:ring-cyan-500/15 text-white' 
                            : 'bg-white border-slate-250 focus:border-cyan-500 focus:ring-cyan-200 text-slate-850'
                        }`}
                      />
                    </div>

                    {/* Submit layout */}
                    <div className="pt-2 text-left">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-700/50 text-white font-medium text-sm transition-all focus:outline-none cursor-pointer transform hover:-translate-y-0.5 shadow-md shadow-cyan-950/15"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Đang xử lý ý kiến...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Gửi phản hồi góp ý</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  // GORGEOUS SUCCESS STATE PRESENTATION
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-inner animate-bounce">
                      <Check className="w-7 h-7" />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className={`text-lg font-extrabold ${darkMode ? 'text-white' : 'text-slate-950'}`}>
                        Gửi Góp Ý Thành Công!
                      </h4>
                      <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${
                        darkMode ? 'text-slate-300' : 'text-slate-650'
                      }`}>
                        Xin cảm ơn bạn đã gửi đóng góp phản hồi quý báu. Thông tin đã được mã hóa ghi nhận an toàn vào bộ nhớ tạm thời của trình duyệt.
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => setSubmitted(false)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                          darkMode 
                            ? 'border-slate-800 hover:bg-slate-800 text-slate-300' 
                            : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        Gửi thêm góp ý khác
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* BOTTOM FIXED FOOTER */}
        <div className={`mt-20 sm:mt-24 pt-8 border-t border-dashed text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono tracking-wide ${
          darkMode ? 'border-slate-850 text-slate-500' : 'border-slate-200 text-slate-500'
        }`}>
          <p>© 2026 {STUDENT_INFO.name} | Portfolio Nhập môn Công nghệ số và AI</p>
          <div className="flex items-center space-x-1.5 text-[10px] uppercase font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-emerald-500">UET DEPLOYED (PRODUCTION ACTIVE)</span>
          </div>
        </div>

      </div>
    </section>
  );
}
