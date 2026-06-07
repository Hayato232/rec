/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Award, 
  Lightbulb, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  Activity, 
  Cpu, 
  ShieldCheck 
} from 'lucide-react';
import { SKILLS_DATA, CHALLENGES_DATA } from '../data';

interface SummarySectionProps {
  darkMode: boolean;
}

export default function SummarySection({ darkMode }: SummarySectionProps) {
  // Stagger configurations
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section
      id="tong-ket"
      className={`py-20 sm:py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-slate-900/40 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Decorative vector grid pattern */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#06b6d4 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-cyan-500/10 text-cyan-400 mb-3 border border-cyan-500/10">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Tổng hợp kết quả</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>
            Hành Trình Học Tập & Đúc Kết
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full"></div>
          <p className={`mt-4 text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Nhìn lại những kỹ năng số hóa bứt phá, thách thức đã vượt qua và định hướng tương lai trong nghiên cứu Công nghệ Sinh học.
          </p>
        </div>

        {/* SECTION 1: NHỮNG KỸ NĂNG ĐẠT ĐƯỢC */}
        <div className="mb-20">
          <div className="flex items-center space-x-2.5 mb-8 justify-center sm:justify-start">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Award className="w-5 h-5" />
            </div>
            <h3 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Những Kỹ Năng Đạt Được
            </h3>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SKILLS_DATA.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`p-5 rounded-2xl border flex flex-col justify-between group hover:shadow-md transition-shadow relative overflow-hidden ${
                  darkMode ? 'bg-slate-900/60 border-slate-805' : 'bg-white border-slate-150'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-mono tracking-widest px-2 py-0.5 rounded uppercase font-semibold ${
                      skill.level === 'Thành thạo'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                        : 'bg-cyan-500/10 text-cyan-450 border border-cyan-500/10'
                    }`}>
                      {skill.level}
                    </span>
                    <CheckCircle2 className={`w-4 h-4 ${
                      skill.level === 'Thành thạo' ? 'text-emerald-400' : 'text-cyan-400'
                    }`} />
                  </div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                    {skill.name}
                  </h4>
                  <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${darkMode ? 'text-slate-455' : 'text-slate-500'}`}>
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* SECTION 2: ĐIỂM TÂM ĐẮC */}
        <div className="mb-20">
          <div className="flex items-center space-x-2.5 mb-8 justify-center sm:justify-start">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Lightbulb className="w-5 h-5" />
            </div>
            <h3 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Điểm Tâm Đắc Nhất
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 font-mono font-bold">01</div>
              <h4 className={`text-base font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Tư duy tổ chức số mẫu mực
              </h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Sự chuẩn hóa toàn bộ tệp, cấu trúc thư mục biểu mẫu, và quy trình phân định nhiệm vụ nhóm mang lại phong thái làm việc chuyên nghiệp, loại bỏ 90% sự xáo trộn tài liệu hay thất lạc dữ liệu.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-450 flex items-center justify-center mb-4 font-mono font-bold">02</div>
              <h4 className={`text-base font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Làm chủ cộng tác viên AI (LLM)
              </h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Sở hữu kiến thức Prompt Engineering nâng cao giúp xem AI như một người đồng nghiệp thông tuệ, trợ giúp việc tư duy ý tưởng giải trình tự bão hòa gen tế bào hay viết báo cáo học tập nhanh gấp 3 lần.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-440 flex items-center justify-center mb-4 font-mono font-bold">03</div>
              <h4 className={`text-base font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Trực giác đạo đức công nghệ
              </h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Nhận thức sâu sắc triết lý đạo đức AI có trách nhiệm, giữ vững tính liêm chính học khoa học trong học đường, luôn tự tay kiểm định thực tế ảo giác từ AI, bảo vệ uy tín dữ liệu học thuật của chính mình.
              </p>
            </motion.div>

          </div>
        </div>

        {/* SECTION 3: THÁCH THỨC ĐÃ GẶP (Infographic Card Table) */}
        <div className="mb-20">
          <div className="flex items-center space-x-2.5 mb-8 justify-center sm:justify-start">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
              <AlertTriangle className="w-5 h-5 animate-bounce" />
            </div>
            <h3 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Thách Thức Đã Vượt Qua
            </h3>
          </div>

          <div className={`border rounded-3xl overflow-hidden shadow-sm ${
            darkMode ? 'bg-slate-950/60 border-slate-805' : 'bg-white border-slate-150'
          }`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Table Left Header */}
              <div className={`lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between ${
                darkMode ? 'bg-slate-900/90' : 'bg-slate-100/70 border-r border-slate-150'
              }`}>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase">UET LOGBOOK SECURE</p>
                  <h4 className={`text-lg font-black mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Biên Bản Khó Khăn</h4>
                  <p className={`text-xs mt-2 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    Tóm lược các rào cản kỹ thuật và tư duy phát sinh trong quá trình học tập thực tế và các đối sách tối ưu.
                  </p>
                </div>
                <div className="hidden lg:block pt-6">
                  <Activity className="w-12 h-12 text-cyan-500/25" />
                </div>
              </div>

              {/* Table Right Grid list */}
              <div className="lg:col-span-9 divide-y divide-dotted divide-slate-200 dark:divide-slate-800">
                {CHALLENGES_DATA.map((item, index) => (
                  <div key={index} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    {/* Obstacle column */}
                    <div className="md:col-span-4 space-y-1">
                      <p className="text-xs font-mono font-bold text-rose-400 uppercase">Thách thức {index + 1}</p>
                      <h5 className={`text-sm sm:text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h5>
                      <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{item.difficulty}</p>
                    </div>

                    {/* Remedy column */}
                    <div className="md:col-span-4 space-y-1">
                      <p className="text-xs font-mono font-bold text-emerald-400 uppercase">Phương pháp xử lý</p>
                      <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{item.solution}</p>
                    </div>

                    {/* Net Impact column */}
                    <div className="md:col-span-4 space-y-1">
                      <p className="text-xs font-mono font-bold text-cyan-400 uppercase">Hiệu quả mang lại</p>
                      <p className={`text-xs leading-relaxed font-semibold ${darkMode ? 'text-cyan-200' : 'text-cyan-800'}`}>{item.impact}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* SECTION 4: ĐỊNH HƯỚNG TƯƠNG LAI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-6 sm:p-10 rounded-3xl border relative overflow-hidden group ${
            darkMode 
              ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/20 border-slate-800 shadow-xl shadow-cyan-950/10' 
              : 'bg-gradient-to-br from-white via-slate-50 to-cyan-50/20 border-slate-205 shadow-md'
          }`}
        >
          {/* Subtle decoration vector */}
          <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-cyan-550/10 blur-[50px] group-hover:scale-110 transition-transform duration-500"></div>

          <div className="max-w-4xl relative z-10 space-y-4">
            <h4 className="text-sm font-mono tracking-widest text-cyan-400 uppercase font-bold flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Định Hướng Ứng Dụng Tương Lai</span>
            </h4>
            
            <h3 className={`text-xl sm:text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Ứng dụng Kỹ năng số và Trí tuệ Nhân tạo trong Nghiên cứu Sinh học phân tử
            </h3>

            <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-350' : 'text-slate-650'}`}>
              Trong bối cảnh kỷ nguyên sinh học số (Digital Biology) đang bùng nổ mạnh mẽ, các kỹ năng đã được đào tạo trong môn <strong className={darkMode ? 'text-slate-100' : 'text-slate-850'}>Nhập môn Công nghệ số và AI</strong> chính là bệ phóng quan trọng. 
              Tôi định hướng sẽ áp dụng triệt để năng lực **Prompt Engineering cao cấp** của mình kết hợp các mô hình dự đoán xếp gấp protein (như AlphaFold) để nghiên cứu cấu trúc phân tử của enzym vi tảo độc đáo. 
              Đồng thời, phương pháp quản lý dữ liệu số hóa logic và tư duy làm việc nhóm trực tuyến đồng bộ sẽ giúp tôi cộng tác hiệu quả với các phòng thí nghiệm quốc tế nhằm tối ưu hóa các dòng chế phẩm sinh học phục vụ bảo vệ sức khỏe và phát triển nông học công nghệ cao bền vững.
            </p>

            <div className="pt-4 flex items-center space-x-4 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Liêm chính khoa học</span>
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                <span>Số hóa sinh học</span>
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
