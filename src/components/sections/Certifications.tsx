import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative border-y border-[var(--border)]">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 space-y-4"
        >
          <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Continuous Learning</h3>
          <h2 className="text-3xl md:text-5xl font-display font-bold">Certifications</h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="card-base p-8 rounded-3xl inline-block text-left w-full max-w-2xl mx-auto relative overflow-hidden group"
        >
          {/* Decorative shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0 shadow-lg text-white">
              <Award className="w-8 h-8" />
            </div>
            
            <div className="flex-1 text-center sm:text-left space-y-2">
              <h3 className="text-2xl font-display font-bold">Responsive Web Design</h3>
              <p className="text-[var(--text-muted)] font-medium">freeCodeCamp</p>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-4 text-sm text-[var(--text-muted)]">
                <span className="px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] font-mono text-xs inline-block">
                  Issued: July 2025
                </span>
                <span className="px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] font-mono text-xs inline-block">
                  Credential ID: omkoshti-rwd
                </span>
              </div>
            </div>
            
            <div className="mt-4 sm:mt-0 flex shrink-0">
              <a 
                href="https://www.freecodecamp.org/certification/omkoshti/responsive-web-design" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--bg)] border border-[var(--border)] hover:bg-[var(--brand)] hover:text-white transition-colors font-medium text-sm focus:ring-2 focus:ring-brand focus:outline-none"
                aria-label="Verify Responsive Web Design Credential on freeCodeCamp"
              >
                Verify Credential <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
