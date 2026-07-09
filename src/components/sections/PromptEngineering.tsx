import { motion } from 'motion/react';
import { BrainCircuit, Cpu, Zap, Code2 } from 'lucide-react';

const CAPABILITIES = [
  {
    title: 'Rapid UI Prototyping',
    description: 'Transforming requirements into functional React component structures in minutes, allowing for faster iteration cycles and quicker feedback.',
    icon: Zap,
  },
  {
    title: 'Boilerplate Automation',
    description: 'Using structured prompts to generate repetitive configuration files, type definitions, and standard testing setups, freeing up time for complex logic.',
    icon: Code2,
  },
  {
    title: 'Architectural Brainstorming',
    description: 'Leveraging LLMs as a sounding board for state management strategies, API design, and component hierarchy before writing a single line of code.',
    icon: Cpu,
  },
];

export function PromptEngineering() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--brand)] to-transparent opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-sm font-medium border border-indigo-500/20">
              <BrainCircuit className="w-4 h-4" />
              Frontend-First Development
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold">Code first, AI assisted.</h2>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              My approach is 80% core frontend engineering and 20% AI-assisted workflows. I rely on a strong foundation in React, TypeScript, and modern CSS to build the actual product, while utilizing AI tools to accelerate the development cycle.
            </p>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              By treating AI as an advanced IDE extension, I can rapidly generate boilerplate, explore architectural patterns, and debug complex edge cases. This keeps my focus on what truly matters: application architecture, performance optimization, and writing clean, maintainable business logic.
            </p>
          </div>
          
          <div className="lg:w-1/2 w-full space-y-4">
            {CAPABILITIES.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-2xl border border-[var(--border)] hover:border-indigo-500/30 transition-colors group"
              >
                <div className="flex gap-4">
                  <div className="p-3 rounded-full bg-[var(--muted)] text-indigo-500 group-hover:bg-indigo-500/10 transition-colors shrink-0 h-min">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                    <p className="text-[var(--text-muted)] text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
