/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Info, Award, Cpu, Sparkles } from 'lucide-react';
import { STUDENT_INFO } from '../data';

interface HeroSectionProps {
  darkMode: boolean;
}

export default function HeroSection({ darkMode }: HeroSectionProps) {
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "Sinh viên Công nghệ Sinh học",
    "Đại học Công nghệ - ĐHQGHN",
    "Ứng dụng AI trong Khoa học Sự sống",
    "Kỹ năng Công nghệ số thế kỷ 21"
  ];

  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetweenPhrases = 2000;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = phrases[phraseIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenPhrases);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="trang-chu"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Dynamic Background Particle Circles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-cyan-500/10 blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        
        {/* Render a grid of delicate floating micro-particles */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full ${darkMode ? 'bg-cyan-500/20' : 'bg-cyan-600/10'}`}
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 8 + 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border border-cyan-500/20 bg-cyan-500/5 text-cyan-400"
          >
            <Sparkles className="w-3.5 h-3.5 animate-bounce" />
            <span>Môn Học: Nhập môn Công nghệ số và AI</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h4
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`text-lg sm:text-xl font-mono tracking-widest ${
                darkMode ? 'text-cyan-400/90' : 'text-cyan-600 font-semibold'
              }`}
            >
              PORTFOLIO HỌC TẬP
            </motion.h4>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
            >
              <span className={darkMode ? 'text-white' : 'text-slate-950'}>
                Sinh viên{" "}
              </span>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-sm font-black">
                {STUDENT_INFO.name}
              </span>
            </motion.h1>
          </div>

          {/* Typing Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
          >
            <p className={`text-base sm:text-lg md:text-xl font-medium tracking-wide ${
              darkMode ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {typedText}
              <span className="inline-block ml-1 w-1 h-5 bg-cyan-400 animate-[blink_1s_infinite] border-r-2 border-cyan-400"></span>
            </p>
          </motion.div>

          {/* Institutional subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Thiết kế danh mục sản phẩm số hóa toàn diện nhằm chứng minh năng lực kết hợp Khoa học sự sống, Công nghệ thông tin và AI có trách nhiệm. Trực quan hóa kết quả học tập tại Trường Đại học Công nghệ - ĐHQGHN.
          </motion.p>

          {/* Actions CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => handleScrollTo('gioi-thieu')}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium shadow-lg hover:shadow-cyan-500/20 transform hover:-translate-y-0.5 transition-all text-sm sm:text-base cursor-pointer"
            >
              <span>Khám phá Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo('du-an')}
              className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl border font-medium transform hover:-translate-y-0.5 transition-all text-sm sm:text-base cursor-pointer ${
                darkMode
                  ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                  : 'border-slate-300 hover:bg-slate-50 text-slate-800'
              }`}
            >
              <span>Xem dự án</span>
            </button>
          </motion.div>

          {/* Decorative mini credentials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-mono opacity-80"
          >
            <div className="flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Mã SV: {STUDENT_INFO.studentId}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Award className="w-3.5 h-3.5 text-blue-400" />
              <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Lớp: {STUDENT_INFO.classId}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: High-tech Scientific SVG Illustration */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full max-w-[400px] aspect-square flex items-center justify-center animate-float"
          >
            {/* Outer neon circles decoration */}
            <div className={`absolute inset-0 rounded-full border border-dashed animate-[spin_40s_linear_infinite] ${
              darkMode ? 'border-cyan-500/20' : 'border-cyan-500/30'
            }`} />
            <div className={`absolute inset-4 rounded-full border border-dashed animate-[spin_20s_linear_infinite_reverse] ${
              darkMode ? 'border-blue-500/10' : 'border-blue-500/25'
            }`} />

            {/* Glowing Biotech/AI Hybrid SVG Graphic */}
            <svg
              viewBox="0 0 200 200"
              className="w-5/6 h-5/6 drop-shadow-[0_0_25px_rgba(6,182,212,0.4)]"
            >
              {/* DNA Double Helix Strands */}
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Central Nucleus Orb */}
              <circle cx="100" cy="100" r="28" fill="url(#grad1)" fillOpacity="0.15" />
              <circle cx="100" cy="100" r="16" fill="url(#grad1)" fillOpacity="0.3" className="animate-pulse" />
              <circle cx="100" cy="100" r="6" fill="#22d3ee" />

              {/* DNA Ladder steps & connectors */}
              {[...Array(6)].map((_, idx) => {
                const theta = (idx / 6) * Math.PI;
                const r = 55;
                const x1 = 100 + r * Math.cos(theta);
                const y1 = 100 + r * Math.sin(theta);
                const x2 = 100 - r * Math.cos(theta);
                const y2 = 100 - r * Math.sin(theta);

                return (
                  <g key={idx} className="opacity-80">
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={darkMode ? 'rgba(6, 182, 212, 0.4)' : 'rgba(2, 132, 199, 0.5)'}
                      strokeWidth="2.5"
                      strokeDasharray="1,4"
                    />
                    <circle cx={x1} cy={y1} r="5" fill="url(#grad1)" />
                    <circle cx={x2} cy={y2} r="5" fill="url(#grad2)" />
                  </g>
                );
              })}

              {/* Neural Node Connections (AI Overlay) */}
              <g className="opacity-90">
                {/* Microchip tracks */}
                <path d="M 60,60 L 100,100 M 140,60 L 100,100 M 140,140 L 100,100 M 60,140 L 100,100" 
                      stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3,3" />
                
                {/* Tech node points */}
                <circle cx="60" cy="60" r="3.5" fill="#06b6d4" />
                <circle cx="140" cy="60" r="3.5" fill="#3b82f6" />
                <circle cx="140" cy="140" r="3.5" fill="#a855f7" />
                <circle cx="60" cy="140" r="3.5" fill="#22d3ee" />

                {/* Sub-node lines to make a mesh network */}
                <path d="M 60,60 L 140,60 L 140,140 L 60,140 Z" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
              </g>
            </svg>

            {/* Glowing technology badging */}
            <div className={`absolute -bottom-4 right-1/4 px-3 py-1.5 rounded-full flex items-center space-x-1.5 shadow-md border ${
              darkMode 
                ? 'bg-slate-900/90 text-cyan-400 border-cyan-500/20' 
                : 'bg-white text-cyan-600 border-cyan-200'
            }`}>
              <Cpu className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs font-mono font-medium">AI + Bioinformatics</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
