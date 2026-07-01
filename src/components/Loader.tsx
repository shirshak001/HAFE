'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 200);
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-cream"
        >
          <div className="flex flex-col items-center max-w-xs w-full px-6">
            {/* Elegant SVG Coffee Bean Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 flex flex-col items-center"
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-primary animate-pulse-soft"
              >
                <path
                  d="M12 3C7.5 3 4 7.5 4 12C4 16.5 7.5 21 12 21C16.5 21 20 16.5 20 12C20 7.5 16.5 3 12 3ZM12 18.5C9 18.5 6.5 15.6 6.5 12C6.5 8.4 9 5.5 12 5.5C15 5.5 17.5 8.4 17.5 12C17.5 15.6 15 18.5 12 18.5Z"
                  fill="currentColor"
                />
                <path
                  d="M12 5.5C10.5 7.5 10 10 10.5 12.5C11 15 12.5 17 14 18.5C12.5 17 11.5 15 11 12.5C10.5 10 11.5 7.5 12 5.5Z"
                  fill="#C49A6C"
                />
              </svg>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mt-4 font-heading text-2xl tracking-widest text-primary uppercase font-bold"
              >
                Hungry Keya
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-xs font-label uppercase tracking-widest mt-1 text-text"
              >
                Artisanal Cafe & Living
              </motion.p>
            </motion.div>

            {/* Custom Progress Bar */}
            <div className="w-full h-[2px] bg-border/40 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-accent"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeInOut' }}
              />
            </div>
            <div className="mt-2 flex justify-between w-full text-[10px] font-label text-text/60 tracking-wider">
              <span>CRAFTING EXPERIENCE</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
