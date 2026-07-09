import { motion } from 'motion/react';
import { AnimatedText } from '../ui/AnimatedText';
import { Code, MapPin, Sparkles, BrainCircuit } from 'lucide-react';

const HIGHLIGHTS = [
  { label: 'Core Stack', value: 'React Ecosystem', icon: Code },
  { label: 'Workflow', value: 'AI-Accelerated', icon: BrainCircuit },
  { label: 'Code Quality', value: 'Production-Ready', icon: Sparkles },
  { label: 'Location', value: 'Jabalpur, India', icon: MapPin },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-2"
            >
              <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">About Me</h3>
              <h2 className="text-3xl md:text-5xl font-display font-bold">Engineering interfaces that scale.</h2>
            </motion.div>
            
            <div className="space-y-4 text-[var(--text-muted)] leading-relaxed text-lg">
              <p>
                I am a Frontend Developer focused on building robust, maintainable applications within the React ecosystem. I prioritize clean architecture, type safety, and responsive design.
              </p>
              <p>
                What sets my workflow apart is my integration of AI Prompt Engineering. I utilize advanced AI tools to rapidly prototype layouts, automate boilerplate, and explore complex architectural solutions. I treat AI as a powerful compiler for thought—allowing me to ship high-quality code faster while maintaining strict engineering standards.
              </p>
              <p>
                My background includes experience in enterprise environments, which taught me the value of structured workflows, clear communication, and delivering reliable software.
              </p>
            </div>
          </div>
          
          <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-base p-6 sm:p-8 rounded-2xl flex flex-col justify-center items-start gap-4 sm:gap-6"
              >
                <stat.icon className="w-10 h-10 text-[var(--brand)] icon-glow" />
                <div>
                  <h4 className="text-xl font-display font-bold">{stat.value}</h4>
                  <p className="text-sm text-[var(--text-muted)] mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
