import { motion } from 'motion/react';

export function Marquee() {
  const text = "LET'S BUILD SOMETHING GREAT • AVAILABLE FOR WORK • ";
  const repeats = 4;
  
  return (
    <div className="py-8 md:py-12 border-y border-[var(--border)] overflow-hidden bg-[var(--card)] flex whitespace-nowrap relative items-center">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent z-10" />
      
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
      >
        <div className="flex gap-8 px-4">
          {[...Array(repeats)].map((_, i) => (
            <span 
              key={i} 
              className="text-4xl md:text-6xl font-display font-bold tracking-widest text-transparent uppercase whitespace-nowrap"
              style={{
                WebkitTextStroke: '1px var(--text-muted)',
                opacity: 0.5
              }}
            >
              {text}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
