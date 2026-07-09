import { motion } from 'motion/react';
import { Search, PenTool, Code, CheckCircle, Zap, Rocket } from 'lucide-react';

const STEPS = [
  { title: "Research & Plan", icon: Search, desc: "Understanding requirements, target audience, and establishing technical architecture." },
  { title: "Wireframe", icon: PenTool, desc: "Designing intuitive UI structures and user flows focusing on maximum conversion." },
  { title: "Development", icon: Code, desc: "Writing clean, modular, and type-safe code using modern React and Tailwind patterns." },
  { title: "Testing", icon: CheckCircle, desc: "Ensuring cross-browser compatibility, responsive behavior, and accessibility compliance." },
  { title: "Optimization", icon: Zap, desc: "Refining bundle sizes, implementing lazy loading, and hitting 95+ Lighthouse scores." },
  { title: "Deployment", icon: Rocket, desc: "Setting up CI/CD pipelines, configuring environment variables, and going live." }
];

export function DevelopmentProcess() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 space-y-4"
        >
          <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Methodology</h3>
          <h2 className="text-3xl md:text-5xl font-display font-bold">The Engineering Process</h2>
          <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            A systematic approach to building production-ready applications, ensuring quality from initial concept to final deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 rounded-2xl card-base flex flex-col items-center gap-4 group hover:border-[var(--brand)] transition-colors"
            >
              {/* Connection Line */}
              {i !== STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-[var(--border)] to-transparent pointer-events-none"></div>
              )}
              
              <div className="w-12 h-12 rounded-full bg-[var(--muted)] flex items-center justify-center group-hover:scale-110 transition-transform group-hover:text-[var(--brand)] z-10 relative">
                <step.icon className="w-5 h-5" />
                <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[var(--brand)] text-white text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </div>
              </div>
              
              <h4 className="font-bold text-sm">{step.title}</h4>
              <p className="text-xs text-[var(--text-muted)]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
