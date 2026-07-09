import { motion } from 'motion/react';
import { Cpu, Terminal, Layout, Layers, Database, Code2 } from 'lucide-react';

const TECH_STACK = [
  { name: 'React', icon: Cpu, color: 'text-cyan-400' },
  { name: 'TypeScript', icon: Code2, color: 'text-blue-500' },
  { name: 'Tailwind CSS', icon: Layout, color: 'text-teal-400' },
  { name: 'JavaScript', icon: Terminal, color: 'text-yellow-400' },
  { name: 'Vite', icon: Layers, color: 'text-purple-500' },
  { name: 'Figma', icon: Database, color: 'text-pink-500' }
];

export function TechMarquee() {
  const repeats = 4;
  
  return (
    <div className="py-6 border-y border-[var(--border)] bg-[var(--card)]/50 backdrop-blur-sm overflow-hidden flex whitespace-nowrap items-center relative">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent z-10 pointer-events-none" />
      
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
      >
        <div className="flex items-center gap-12 px-6">
          {[...Array(repeats)].map((_, i) => (
            <div key={`group-${i}`} className="flex items-center gap-12">
              {TECH_STACK.map((tech, idx) => (
                <div key={`${i}-${idx}`} className="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 cursor-default">
                  <tech.icon className={`w-8 h-8 ${tech.color}`} />
                  <span className="text-xl font-display font-medium text-[var(--text-secondary)]">{tech.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
