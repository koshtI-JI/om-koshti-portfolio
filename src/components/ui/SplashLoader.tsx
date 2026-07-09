import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function SplashLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Wait a bit after reaching 100%
          return 100;
        }
        // Random increment for a more organic feel
        return Math.min(prev + Math.floor(Math.random() * 15) + 5, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--text-primary)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--brand)]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Name Reveal */}
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight"
          >
            OM KOSHTI
          </motion.h1>
        </div>

        {/* Subtext Reveal */}
        <div className="overflow-hidden mb-16">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="text-[var(--text-muted)] tracking-[0.3em] text-sm md:text-base font-medium uppercase"
          >
            Portfolio
          </motion.p>
        </div>

        {/* Progress Counter & Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="w-full max-w-xs flex flex-col items-center gap-4"
        >
          <div className="font-mono text-xl text-[var(--brand)] font-medium">
            {progress}%
          </div>
          <div className="w-full h-[2px] bg-[var(--border)] overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-[var(--brand)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
