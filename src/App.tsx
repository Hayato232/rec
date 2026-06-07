/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SummarySection from './components/SummarySection';
import FeedbackSection from './components/FeedbackSection';
import BackToTop from './components/BackToTop';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // 1. Initial State: check localStorage first, then default to system configuration
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Read system hardware preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Toggle classes and persist state choices
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Synchronize on runtime with system preference switches (if user hasn't explicitly set overriding keys)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      const userHasOverridden = localStorage.getItem('theme');
      if (!userHasOverridden) {
        setDarkMode(e.matches);
      }
    };

    // Keep active event listeners
    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-500 overflow-x-hidden font-sans select-none selection:bg-cyan-500 selection:text-white ${
        darkMode ? 'bg-mesh-dark text-slate-100' : 'bg-mesh-light text-slate-900'
      }`}
    >
      {/* Sticky top-level navigation container */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="relative">
        {/* Section 1: Hero view containing biotechnology visual illustrations & typing effect */}
        <HeroSection darkMode={darkMode} />

        {/* Section 2: Detailed educational credentials & roadmap timeline */}
        <AboutSection darkMode={darkMode} />

        {/* Section 3: Grids representing the 6 practical portfolio projects & details dialog */}
        <ProjectsSection darkMode={darkMode} />

        {/* Section 4: Achieved skill summary indexes & challenge logs */}
        <SummarySection darkMode={darkMode} />

        {/* Section 5: Dynamic feedback forms, local submission logging, social connections */}
        <FeedbackSection darkMode={darkMode} />
      </main>

      {/* Auxiliary: Back-to-top micro floating trigger */}
      <BackToTop darkMode={darkMode} />
    </div>
  );
}
