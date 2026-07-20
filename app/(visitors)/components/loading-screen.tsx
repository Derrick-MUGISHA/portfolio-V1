'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  // Start true so there's no flash of content on first visit
  const [isLoading, setIsLoading] = useState(true);
  const [showIcon, setShowIcon] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisitedPortfolio');

    if (hasVisited) {
      setIsLoading(false);
      return;
    }

    const iconTimer = setTimeout(() => setShowIcon(true), 200);

    const slowNetwork =
      (navigator as any).connection?.effectiveType === '2g' ||
      (navigator as any).connection?.saveData;

    const delay = slowNetwork ? 3000 : 1800;
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('hasVisitedPortfolio', 'true');
    }, delay);

    return () => {
      clearTimeout(iconTimer);
      clearTimeout(loadingTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          <div className="relative flex flex-col items-center">
            <AnimatePresence>
              {showIcon && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  className="relative"
                >
                  <div className="w-20 h-20 md:w-28 md:h-28 relative z-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden shadow-2xl">
                    <img
                      src="/logo-icon.png"
                      alt="Derrick Mugisha"
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  {/* Glow ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-white/10"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  />

                  {/* Ambient glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-violet-600/30 to-sky-600/30 rounded-full blur-2xl -z-10"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress bar */}
            <motion.div
              className="mt-10 h-[2px] bg-white/10 rounded-full overflow-hidden"
              style={{ width: 160 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-violet-500 via-sky-400 to-violet-500 rounded-full"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              />
            </motion.div>

            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="text-white/40 mt-5 text-xs font-mono tracking-widest uppercase"
            >
              Loading...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
