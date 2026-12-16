import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { splashData } from '../data.js';

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timeoutMs = prefersReducedMotion ? 120 : splashData.durationMs;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={() => setVisible(false)}
          aria-label={splashData.loadingLabel}
          role="status"
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-white dark:bg-[#171c28]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-mono text-2xl font-semibold text-[#6c63ff] sm:text-3xl">
                &lt;
              </span>
              <span className="font-signature text-5xl font-bold text-[#603cba] sm:text-6xl dark:text-white">
                {splashData.logoText}
              </span>
              <span className="font-mono text-2xl font-semibold text-[#6c63ff] sm:text-3xl">
                /&gt;
              </span>
            </div>

            <div className="h-1 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 0.85,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#603cba]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
