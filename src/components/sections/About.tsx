import { motion } from 'motion/react';
import { AnimatedText } from '../ui/AnimatedText';
import { Code, MapPin, Sparkles, BrainCircuit } from 'lucide-react';

const HIGHLIGHTS = [
  { label: 'Enterprise Stack', value: 'SAP ABAP', icon: Code },
  { label: 'Web Stack', value: 'React & Node.js', icon: BrainCircuit },
  { label: 'Education', value: 'B.Tech CSE 2025', icon: Sparkles },
  { label: 'Location', value: 'Jabalpur, MP, India', icon: MapPin },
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
              <p className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">About Me</p>
              <h2 className="text-3xl md:text-5xl font-display font-bold">Engineering interfaces that scale.</h2>
            </motion.div>
            
            <div className="space-y-4 text-[var(--text-muted)] leading-relaxed text-lg">
              <p>
                I am Om Koshti, a 2025 B.Tech graduate in Computer Science &amp; Engineering based in Jabalpur, Madhya Pradesh, India. My core focus is SAP ABAP development—working across the Data Dictionary (SE11), ALV Reports (SE38), Module Pool programming (SE80), Table Maintenance Generators (TMG), and troubleshooting with the ABAP Debugger.
              </p>
              <p>
                Alongside enterprise SAP systems, I work as a web developer building fast, responsive interfaces with React.js, JavaScript, Node.js, SQL, and Tailwind CSS, as well as interactive browser experiences using HTML5 game development.
              </p>
              <p>
                My background in structured enterprise workflows helps me write maintainable code, communicate clearly, and ship reliable software across both SAP and modern web stacks.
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
                  <h3 className="text-xl font-display font-bold">{stat.value}</h3>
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
