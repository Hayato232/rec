/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  darkMode: boolean;
}

export default function BackToTop({ darkMode }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle visibility based on scrolled depth
      setVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          onClick={scrollToTop}
          title="Về đầu trang"
          aria-label="Scroll back to top"
          className={`fixed bottom-6 right-6 z-40 p-3 rounded-full cursor-pointer shadow-lg outline-none hover:scale-110 transition-all border ${
            darkMode
              ? 'bg-slate-900 border-slate-750 text-cyan-400 hover:bg-slate-800 shadow-cyan-950/20'
              : 'bg-white border-slate-200 text-cyan-600 hover:bg-slate-50 shadow-slate-300/40'
          }`}
        >
          <ArrowUp className="w-5 h-5 animate-pulse-slow" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
