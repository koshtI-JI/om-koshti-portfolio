import { motion } from 'motion/react';
import { Monitor, Smartphone, Zap, Palette, Layers, Code } from 'lucide-react';

const SERVICES = [
  {
    title: 'React Ecosystem',
    description: 'Building robust, state-driven single-page applications utilizing modern React hooks, component lifecycle, and state management strategies.',
    icon: Code
  },
  {
    title: 'AI-Accelerated Development',
    description: 'Applying prompt engineering to speed up prototyping, generate boilerplate, and debug complex issues rapidly without sacrificing quality.',
    icon: Zap
  },
  {
    title: 'Responsive Architecture',
    description: 'Creating interfaces that adapt flawlessly to any screen size, guaranteeing an optimal experience across desktop, tablet, and mobile devices.',
    icon: Smartphone
  },
  {
    title: 'API Integration',
    description: 'Connecting frontend interfaces smoothly with backend REST APIs, ensuring robust data fetching, caching, and error handling.',
    icon: Layers
  },
  {
    title: 'Frontend Performance',
    description: 'Enhancing application speed through code splitting, lazy loading, and optimized asset delivery for strict Lighthouse metrics.',
    icon: Monitor
  },
  {
    title: 'Design System Implementation',
    description: 'Translating Figma designs into pixel-perfect React components and maintaining consistent design tokens using Tailwind CSS.',
    icon: Palette
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Capabilities</h3>
          <h2 className="text-3xl md:text-5xl font-display font-bold">Core Competencies</h2>
          <p className="text-[var(--text-muted)] text-lg">
            Delivering high-quality frontend solutions tailored to modern web standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-base p-8 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-[var(--brand)]">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
              <p className="text-[var(--text-muted)] leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
