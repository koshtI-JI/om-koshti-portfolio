import { motion } from 'motion/react';
import { TIMELINE } from '../../data/portfolio';
import { GraduationCap, Briefcase, Rocket, Calendar } from 'lucide-react';

export function Experience() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'education': return <GraduationCap className="w-5 h-5" />;
      case 'experience': return <Briefcase className="w-5 h-5" />;
      case 'milestone': return <Rocket className="w-5 h-5" />;
      default: return <Calendar className="w-5 h-5" />;
    }
  };

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 space-y-4 text-center md:text-left"
        >
          <p className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Journey</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">Experience & Education</h2>
        </motion.div>

        <div className="space-y-12 relative timeline-line before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[var(--border)] before:to-transparent">
          {TIMELINE.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[var(--bg)] bg-[var(--brand)] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110">
                {getIcon(item.type)}
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] card-base p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                  <div className="flex items-center gap-4">
                    {item.logo && (
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-[var(--border)] shrink-0 shadow-sm bg-white dark:bg-[var(--card)] flex items-center justify-center relative group-logo">
                        <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-[var(--text-muted)] bg-[var(--muted)] z-0">
                          {item.company.charAt(0)}
                        </div>
                        <img 
                          src={item.logo} 
                          alt={`${item.company} logo — ${item.title}`} 
                          loading="lazy"
                          className="w-full h-full object-contain p-1 z-10 bg-white dark:bg-transparent relative" 
                          onError={(e) => {
                            e.currentTarget.style.opacity = '0';
                          }}
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display font-bold text-xl">{item.title}</h3>
                      <div className="text-[var(--brand)] font-medium mt-1">{item.company}</div>
                    </div>
                  </div>
                  <time className="text-sm text-[var(--text-muted)] font-mono bg-[var(--bg)] px-3 py-1 rounded-full border border-[var(--border)] shrink-0 mt-2 sm:mt-0 self-start sm:self-center">
                    {item.year}
                  </time>
                </div>
                
                <p className="text-[var(--text-muted)] leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
