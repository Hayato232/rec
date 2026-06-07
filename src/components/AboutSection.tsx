/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  User, 
  Hash, 
  MapPin, 
  BookOpen, 
  Heart, 
  Target, 
  Compass, 
  FileCheck, 
  GraduationCap, 
  Award, 
  Dna,
  Clock
} from 'lucide-react';
import { STUDENT_INFO, PORTFOLIO_OBJECTIVES, EDUCATION_TIMELINE } from '../data';

interface AboutSectionProps {
  darkMode: boolean;
}

export default function AboutSection({ darkMode }: AboutSectionProps) {
  // Container motion presets
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section
      id="gioi-thieu"
      className={`py-20 sm:py-24 relative transition-colors duration-300 ${
        darkMode ? 'bg-slate-900/40 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Decorative vertical background tech lines */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
        <div className={`absolute top-0 bottom-0 left-[15%] w-[1px] ${darkMode ? 'bg-cyan-500' : 'bg-cyan-600'}`}></div>
        <div className={`absolute top-0 bottom-0 left-[85%] w-[1px] ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-cyan-500/10 text-cyan-400 mb-3 border border-cyan-500/10">
            <User className="w-3.5 h-3.5" />
            <span>Thông tin sinh viên</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>
            Giới Thiệu Bản Thân
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full"></div>
          <p className={`mt-4 text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Hành trình học tập, mục tiêu phấn đấu và hoài bão nghiên cứu của một sinh viên Công nghệ Sinh học tại VNU-UET.
          </p>
        </div>

        {/* 2-Column Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
          
          {/* LEFT COLUMN: Profile placeholder & Cyber student card details */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className={`p-6 rounded-3xl border shadow-xl relative overflow-hidden group ${
                darkMode 
                  ? 'bg-slate-950/80 border-slate-800 shadow-cyan-950/20' 
                  : 'bg-white border-slate-200'
              }`}
            >
              {/* Decorative top colored bar */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"></div>

              {/* Card Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-1.5 font-mono text-[10px] tracking-widest text-cyan-400">
                  <Dna className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>BIOTECH INDENTIFICATION CORE</span>
                </div>
                <div className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                  darkMode ? 'bg-cyan-950/70 text-cyan-400' : 'bg-cyan-50 text-cyan-600'
                }`}>
                  Lớp: {STUDENT_INFO.classId}
                </div>
              </div>

              {/* Avatar Photo Frame */}
              <div className="relative mx-auto w-48 h-48 rounded-2xl overflow-hidden mb-6 border-2 border-cyan-500/20 shadow-inner group">
                <img
                  src={STUDENT_INFO.avatarUrl}
                  alt={STUDENT_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-[10px] text-cyan-400 font-mono tracking-wide w-full text-center">UET Placeholder Image</p>
                </div>
              </div>

              {/* Student Card Attributes */}
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{STUDENT_INFO.name}</h3>
                  <p className={`text-xs font-semibold uppercase mt-0.5 tracking-wide ${
                    darkMode ? 'text-cyan-400' : 'text-cyan-600'
                  }`}>{STUDENT_INFO.major}</p>
                </div>

                <div className={`pt-4 border-t border-dashed space-y-2.5 text-xs sm:text-sm font-sans ${
                  darkMode ? 'border-slate-800' : 'border-slate-200'
                }`}>
                  <div className="flex justify-between items-center">
                    <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Mã sinh viên:</span>
                    <span className="font-mono font-medium">{STUDENT_INFO.studentId}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Khóa học:</span>
                    <span className="font-medium">K70 - Kỷ nguyên số</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Cơ sở đào tạo:</span>
                    <span className="font-medium text-right max-w-[200px] truncate">Đại học Công nghệ - ĐHQGHN</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Specific Personal details & Academic Goals */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* General Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`p-6 sm:p-8 rounded-3xl border shadow-md relative ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-150'
              }`}
            >
              <h3 className={`text-lg font-bold flex items-center space-x-2 mb-4 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`}>
                <User className="w-5 h-5" />
                <span>Bản ghi Lý lịch học tập</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className={`p-3 rounded-2xl border ${darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                  <p className={`text-[10px] uppercase font-mono tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Mã sinh viên & Lớp</p>
                  <p className="font-bold mt-1">{STUDENT_INFO.studentId} — {STUDENT_INFO.classId}</p>
                </div>
                <div className={`p-3 rounded-2xl border ${darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                  <p className={`text-[10px] uppercase font-mono tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Sở thích cá nhân</p>
                  <p className="font-medium mt-1 truncate" title={STUDENT_INFO.hobbies}>{STUDENT_INFO.hobbies}</p>
                </div>
                <div className={`p-3 rounded-2xl border sm:col-span-2 ${darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                  <p className={`text-[10px] uppercase font-mono tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Đào tạo đại học</p>
                  <p className="font-bold mt-1 text-slate-850 dark:text-cyan-100">{STUDENT_INFO.university}</p>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Xếp hạng chất lượng giáo dục hàng đầu lĩnh vực Khoa học đời sống.</p>
                </div>
              </div>
            </motion.div>

            {/* Academic Core Areas Grid (Goals, Biotech directions, Portfolio) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              
              {/* Card 1: Học tập & Nghiên cứu */}
              <motion.div
                variants={itemVariants}
                className={`p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow group ${
                  darkMode ? 'bg-slate-900/60 border-slate-805' : 'bg-white border-slate-150'
                }`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:scale-105 transition-transform">
                    <Target className="w-5 h-5" />
                  </div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Mục Tiêu Học Tập</h4>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="inline-block mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0"></span>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                      <strong>Đạt học bổng</strong> khuyến khích học tập tích lũy trong năm thứ 2 học đại học.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="inline-block mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0"></span>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                      <strong>Ghi tên</strong> trong một bài báo nghiên cứu khoa học đăng trên tạp chí ISI/Scopus uy tín.
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Card 2: Định hướng Career */}
              <motion.div
                variants={itemVariants}
                className={`p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow group ${
                  darkMode ? 'bg-slate-900/60 border-slate-805' : 'bg-white border-slate-150'
                }`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-400 group-hover:scale-105 transition-transform">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Định Hướng Phát Triển</h4>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="inline-block mt-1 w-1.5 h-1.5 rounded-full bg-blue-450 flex-shrink-0"></span>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                      Tiếp tục học liên thông trực tiếp lên <strong>bậc Thạc sĩ</strong> chuyên ngành Công nghệ sinh học.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="inline-block mt-1 w-1.5 h-1.5 rounded-full bg-blue-450 flex-shrink-0"></span>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                      <strong>Tham gia trực tiếp</strong> nghiên cứu khoa học chuyên sâu tại các viện thí nghiệm Gen và Protein trọng điểm.
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Card 3: Mục tiêu Portfolio (Span across 2 columns on medium screens) */}
              <motion.div
                variants={itemVariants}
                className={`p-6 rounded-3xl border shadow-sm hover:shadow-md md:col-span-2 transition-shadow group ${
                  darkMode ? 'bg-slate-900/60 border-slate-805' : 'bg-white border-slate-150'
                }`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:scale-105 transition-transform">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Mục Tiêu Của Portfolio Học Tập này</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {PORTFOLIO_OBJECTIVES.map((obj, i) => (
                    <div key={i} className="space-y-1">
                      <h5 className={`text-xs font-semibold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
                        {i + 1}. {obj.title}
                      </h5>
                      <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{obj.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

            </motion.div>

          </div>

        </div>

        {/* TIMELINE OF ACADEMIC DEVELOPMENT */}
        <div className="mt-16 sm:mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className={`text-2xl font-bold flex items-center justify-center space-x-2 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              <Clock className="w-5 h-5 text-cyan-400 mr-1" />
              <span>Tiến Trình Phát Triển & Mục Tiêu</span>
            </h3>
            <p className={`text-xs sm:text-sm mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Lộ trình từ ngày đầu gia nhập nhà trường đến các dấu mốc tương lai kỳ vọng.
            </p>
          </div>

          {/* Stepper timeline container */}
          <div className="relative max-w-4xl mx-auto">
            {/* Center rail for desktop, left rail for mobile */}
            <div className={`absolute top-2 bottom-2 w-0.5 ${
              darkMode ? 'bg-slate-800' : 'bg-slate-200'
            } left-4 md:left-1/2 transform md:-translate-x-1/2`} />

            <div className="space-y-8">
              {EDUCATION_TIMELINE.map((event, idx) => {
                const isEven = idx % 2 === 0;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Left/Right gap box for desktop */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Timeline Node Symbol on line */}
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-md ${
                        event.type === 'education'
                          ? 'bg-cyan-500 border-white text-white'
                          : event.type === 'milestone'
                            ? 'bg-indigo-500 border-white text-white'
                            : 'bg-emerald-500 border-white text-white'
                      }`}>
                        {event.type === 'education' ? (
                          <GraduationCap className="w-4 h-4" />
                        ) : event.type === 'milestone' ? (
                          <Award className="w-4 h-4" />
                        ) : (
                          <Target className="w-4 h-4" />
                        )}
                      </div>
                    </div>

                    {/* Timeline Event Card */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                      <div className={`p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow relative ${
                        darkMode 
                          ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700' 
                          : 'bg-white border-slate-200'
                      }`}>
                        {/* Period label */}
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-[10px] font-mono tracking-wider uppercase font-semibold px-2 py-0.5 rounded-full ${
                            event.type === 'education'
                              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/10'
                              : event.type === 'milestone'
                                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10'
                                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                          }`}>
                            {event.period}
                          </span>
                          {event.location && (
                            <span className={`text-[10px] font-mono flex items-center space-x-1 ${
                              darkMode ? 'text-slate-450' : 'text-slate-550'
                            }`}>
                              <MapPin className="w-3 h-3 text-red-400" />
                              <span>{event.location}</span>
                            </span>
                          )}
                        </div>

                        {/* Event details */}
                        <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {event.title}
                        </h4>
                        <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}>
                          {event.description}
                        </p>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
