import Tilt from 'react-parallax-tilt';
import { motion } from 'motion/react';
import { 
  FileCode2, 
  Terminal, 
  Layout, 
  Cpu,
  Layers,
  Database,
  PenTool,
  BrainCircuit,
  GitBranch
} from 'lucide-react';

const SKILLS = [
  { name: 'React.js', icon: Cpu, color: 'icon-react' },
  { name: 'JavaScript', icon: Terminal, color: 'icon-js' },
  { name: 'TypeScript', icon: FileCode2, color: 'icon-ts' },
  { name: 'Tailwind CSS', icon: Layout, color: 'icon-tailwind' },
  { name: 'HTML5 & CSS3', icon: Layers, color: 'text-orange-500 icon-glow' },
  { name: 'Git & GitHub', icon: GitBranch, color: 'icon-github' },
  { name: 'REST APIs', icon: Database, color: 'icon-api' },
  { name: 'Figma & UI', icon: PenTool, color: 'text-pink-500 icon-glow' },
  { name: 'Prompt Engineering', icon: BrainCircuit, color: 'text-indigo-500 icon-glow' },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="bg-grid-pattern absolute inset-0 opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Expertise</h3>
          <h2 className="text-3xl md:text-5xl font-display font-bold">My Technical Arsenal</h2>
          <p className="text-[var(--text-muted)] text-lg">
            A comprehensive toolkit that enables me to build robust, scalable, and visually stunning applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {SKILLS.map((skill, index) => (
            <Tilt key={skill.name} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={2000} className="h-full rounded-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 h-full rounded-2xl flex flex-col items-center justify-center gap-4 text-center group cursor-pointer"
              >
                <div className={`p-4 rounded-full bg-[var(--muted)] group-hover:bg-[var(--bg)] transition-colors ${skill.color} icon-glow`}>
                  <skill.icon className="w-8 h-8" />
                </div>
                <h4 className="font-medium text-sm md:text-base">{skill.name}</h4>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
