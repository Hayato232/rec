/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderOpen, 
  Search, 
  MessageSquareCode, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  X, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data';

interface ProjectsSectionProps {
  darkMode: boolean;
}

// Map strings in data to ready-to-use Lucide components safely
const IconMap: Record<string, ComponentType<{ className?: string }>> = {
  FolderOpen,
  Search,
  MessageSquareCode,
  Users,
  Sparkles,
  ShieldCheck,
};

export default function ProjectsSection({ darkMode }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedProject]);

  return (
    <section
      id="du-an"
      className={`py-20 sm:py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-cyan-500/10 text-cyan-400 mb-3 border border-cyan-500/10">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Kế hoạch thực hành</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>
            Các Dự Án Học Tập
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full"></div>
          <p className={`mt-4 text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Trưng bày 6 sản phẩm cốt lõi đã hoàn thiện trong học phần, kết hợp phương thức Công nghệ số và tư duy Ứng dụng AI.
          </p>
        </div>

        {/* 6-Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project, idx) => {
            const ProjectIcon = IconMap[project.iconName] || FolderOpen;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`p-6 rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group ${
                  darkMode 
                    ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/70' 
                    : 'bg-slate-50 border-slate-205 hover:border-cyan-200 hover:bg-white'
                }`}
              >
                <div>
                  {/* Category & Custom Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-mono tracking-wider uppercase font-semibold px-2 py-0.5 rounded ${
                      darkMode ? 'bg-slate-950 text-cyan-400' : 'bg-cyan-50 text-cyan-700'
                    }`}>
                      {project.category}
                    </span>
                    <div className={`p-2 rounded-xl transition-all ${
                      darkMode ? 'bg-slate-950 text-cyan-400 group-hover:bg-cyan-950' : 'bg-white text-cyan-600 border border-slate-200 shadow-sm group-hover:border-cyan-200'
                    }`}>
                      <ProjectIcon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Info */}
                  <h3 className={`text-lg font-bold group-hover:text-cyan-400 transition-colors ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${
                    darkMode ? 'text-slate-350' : 'text-slate-600'
                  }`}>
                    {project.shortDescription}
                  </p>

                  <div className={`mt-4 pt-4 border-t border-dashed space-y-2 text-xs leading-relaxed ${
                    darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                  }`}>
                    <p className="line-clamp-2"><strong className={darkMode ? 'text-slate-200' : 'text-slate-700'}>Mục tiêu: </strong>{project.objective}</p>
                  </div>
                </div>

                {/* Bottom Trigger */}
                <div className="mt-6">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 border cursor-pointer transition-all ${
                      darkMode
                        ? 'border-slate-800 hover:bg-slate-800 hover:text-white hover:border-slate-700 bg-slate-900/25 text-slate-300'
                        : 'border-slate-200 hover:border-cyan-300 hover:bg-cyan-50/50 bg-white text-slate-700'
                    }`}
                  >
                    <span>Xem chi tiết dự án</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FULLSCREEN DETAIL MODAL DIALOG */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl relative z-10 p-6 sm:p-10 ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-100 text-slate-900'
                }`}
              >
                {/* Modal Static Bar */}
                <div className="flex justify-between items-start mb-6 pb-4 border-b border-dashed border-slate-250 dark:border-slate-850">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400 font-semibold">
                      CHI TIẾT DỰ ÁN HỌC TẬP {PROJECTS_DATA.indexOf(selectedProject) + 1}/6
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-black mt-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`p-2 rounded-xl transition-all cursor-pointer ${
                      darkMode ? 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-755' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Core Modal Content */}
                <div className="space-y-8 font-sans">
                  
                  {/* 1. MỤC TIÊU BÀI TẬP */}
                  <div className={`p-5 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/55 border-cyan-900/20' : 'bg-cyan-50/30 border-cyan-100'
                  }`}>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <span>1. Mục tiêu bài tập:</span>
                    </h4>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {selectedProject.objective}
                    </p>
                  </div>

                  {/* 2. QUÁ TRÌNH THỰC HIỆN */}
                  <div className="space-y-4">
                    <h4 className={`text-sm font-bold uppercase tracking-wider ${
                      darkMode ? 'text-slate-300' : 'text-slate-800'
                    }`}>
                      2. Quá trình thực hiện:
                    </h4>
                    <div className="space-y-3 pl-2">
                      {selectedProject.process.map((step, sIdx) => (
                        <div key={sIdx} className="flex items-start space-x-3.5">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold flex items-center justify-center mt-0.5 shadow-sm">
                            {sIdx + 1}
                          </div>
                          <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. HÌNH ẢNH MINH CHỨNG */}
                  <div className="space-y-4">
                    <h4 className={`text-sm font-bold uppercase tracking-wider ${
                      darkMode ? 'text-slate-300' : 'text-slate-800'
                    }`}>
                      3. Hình ảnh minh chứng:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                      {selectedProject.screenshots.map((screen, sIdx) => (
                        <div 
                          key={sIdx} 
                          className={`rounded-2xl border p-3 flex flex-col justify-between ${
                            darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                              src={screen.url}
                              alt={screen.caption}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
                            />
                            {/* Decorative biotech micro label */}
                            <div className="absolute top-2 right-2 bg-slate-950/85 px-2 py-0.5 rounded text-[8px] font-mono tracking-wider text-cyan-400 border border-cyan-500/20">
                              SCREEN_VERIFIED_{sIdx + 1}
                            </div>
                          </div>
                          <p className={`text-[11px] text-center mt-2 font-medium leading-relaxed px-1 ${
                            darkMode ? 'text-slate-400' : 'text-slate-500'
                          }`}>
                            {screen.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. SẢN PHẨM CUỐI CÙNG */}
                  <div className="space-y-2">
                    <h4 className={`text-sm font-bold uppercase tracking-wider ${
                      darkMode ? 'text-slate-300' : 'text-slate-800'
                    }`}>
                      4. Sản phẩm cuối cùng:
                    </h4>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      Sản phẩm được đóng gói thành báo cáo khoa học tích hợp các định dạng chuẩn hóa, sơ đồ phân tích thông tin y sinh, bộ quy tắc Prompt và bảng phân rã liêm chính đạo đức. Toàn bộ thông tin được cập nhật và trình bày trực tuyến.
                    </p>
                  </div>

                  {/* 5. LIÊN KẾT GOOGLE DOCS */}
                  <div className={`pt-6 border-t border-dashed flex flex-col sm:flex-row items-center justify-between gap-4 ${
                    darkMode ? 'border-slate-800' : 'border-slate-205'
                  }`}>
                    <div className="flex items-center space-x-3 text-left">
                      <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                        <FileText className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h5 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Tài liệu Google Docs dự án</h5>
                        <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Xem trực tiếp báo cáo học tập chi tiết của Vũ Quốc Huy</p>
                      </div>
                    </div>
                    
                    <a
                      href={selectedProject.googleDocsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition-colors cursor-pointer shadow-md shadow-cyan-950/10"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Xem Google Docs</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
