/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, GraduationCap } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('trang-chu');

  // List of sections to navigate
  const navItems = [
    { id: 'trang-chu', label: 'Trang chủ' },
    { id: 'gioi-thieu', label: 'Giới thiệu' },
    { id: 'du-an', label: 'Dự án' },
    { id: 'tong-ket', label: 'Tổng kết' },
    { id: 'lien-he', label: 'Liên hệ' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offsetY = 80; // height of fixed header
      const top = el.getBoundingClientRect().top + window.scrollY - offsetY;
      window.scrollTo({ top, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-slate-900/85 border-b border-slate-800/60 shadow-lg backdrop-blur-md'
            : 'bg-white/85 border-b border-slate-200/60 shadow-md backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('trang-chu')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className={`p-2 rounded-xl transition-all duration-300 ${
              darkMode ? 'bg-cyan-950/70 text-cyan-400 border border-cyan-800/40' : 'bg-cyan-50 text-cyan-600 border border-cyan-200'
            } group-hover:scale-105`}>
              <GraduationCap className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div>
              <span className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Huy<span className="text-cyan-500 font-medium">.Biotech</span>
              </span>
              <p className={`text-[9px] font-mono tracking-wider uppercase -mt-0.5 ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>UET - VNU Portfolio</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? darkMode
                      ? 'bg-cyan-950/40 text-cyan-400 border-b-2 border-cyan-400 font-semibold'
                      : 'bg-cyan-50 text-cyan-600 border-b-2 border-cyan-500 font-semibold'
                    : darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/30'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`ml-4 p-2.5 rounded-xl transition-all duration-300 ${
                darkMode
                  ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700 hover:text-yellow-300 border border-slate-700'
                  : 'bg-slate-100 text-slate-800 hover:bg-slate-200 hover:text-slate-900 border border-slate-200'
              }`}
              title={darkMode ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center space-x-2">
            {/* Dark Mode Toggle for Mobile */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all ${
                darkMode
                  ? 'bg-slate-800 text-yellow-400 border border-slate-700'
                  : 'bg-slate-100 text-slate-800 border border-slate-200'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'text-slate-200 hover:text-white hover:bg-slate-800'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-expanded={isOpen}
              aria-label="Toggle main menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-80 border-b' : 'max-h-0'
        } ${
          darkMode ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-150'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1 sm:px-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                activeSection === item.id
                  ? darkMode
                    ? 'bg-cyan-950/50 text-cyan-400 font-bold'
                    : 'bg-cyan-50 text-cyan-600 font-bold'
                  : darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
