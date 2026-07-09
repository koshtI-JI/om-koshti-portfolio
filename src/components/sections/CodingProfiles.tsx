import { motion } from 'motion/react';
import { Code2, Github, CheckCircle2, MonitorSmartphone, Zap, BrainCircuit, Users, ExternalLink } from 'lucide-react';

const REASONS = [
  { name: 'Clean Code Architecture', icon: Code2 },
  { name: 'Responsive UI Design', icon: MonitorSmartphone },
  { name: 'React Ecosystem', icon: CheckCircle2 },
  { name: 'Robust API Integration', icon: Zap },
  { name: 'Frontend Performance (95+ LH)', icon: Zap },
  { name: 'AI-Assisted Workflows', icon: BrainCircuit },
  { name: 'Cross-Functional Collaboration', icon: Users },
];

const PROFILES = [
  { name: 'LeetCode', link: 'https://leetcode.com', logo: 'LC' },
  { name: 'CodeChef', link: 'https://www.codechef.com', logo: 'CC' },
  { name: 'HackerRank', link: 'https://www.hackerrank.com', logo: 'HR' },
  { name: 'Codeforces', link: 'https://codeforces.com', logo: 'CF' },
  { name: 'GeeksforGeeks', link: 'https://auth.geeksforgeeks.org', logo: 'GFG' },
];

export function CodingProfiles() {
  return (
    <section className="py-24 border-y border-[var(--border)] relative overflow-hidden bg-[var(--muted)]/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Why Hire Me */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase mb-2">The Value Proposition</h3>
            <h2 className="text-3xl md:text-4xl font-display font-bold">Why Hire Me?</h2>
            <p className="text-[var(--text-muted)] mt-4 text-lg">
              I bring a disciplined engineering mindset combined with a sharp eye for design. Here is what I prioritize in every project:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REASONS.map((reason, i) => (
              <motion.div
                key={reason.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-xl card-base"
              >
                <div className="p-2 rounded-lg bg-[var(--muted)] text-[var(--brand)]">
                  <reason.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">{reason.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GitHub Stats & Profiles */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase mb-2">Code & Algorithms</h3>
            <h2 className="text-3xl md:text-4xl font-display font-bold">Developer Presence</h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card-base p-6"
          >
            <a href="https://github.com/koshtI-JI" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 mb-6 pb-6 border-b border-[var(--border)] group focus:ring-2 focus:ring-brand focus:outline-none rounded-lg p-2 -ml-2 hover:bg-[var(--muted)] transition-colors cursor-pointer">
              <Github className="w-8 h-8 group-hover:text-[var(--brand)] transition-colors" />
              <div>
                <h4 className="font-bold text-lg flex items-center gap-2 group-hover:text-[var(--brand)] transition-colors">
                  koshtI-JI
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="text-[var(--text-muted)] text-sm">Open Source Contributions</p>
              </div>
            </a>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-3xl font-display font-bold">40+</p>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-1">Repositories</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-[var(--brand)]">300+</p>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-1">Contributions</p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-wrap gap-3">
            {PROFILES.map((profile, i) => (
              <motion.a
                key={profile.name}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                aria-label={`${profile.name} Profile`}
                className="flex items-center gap-2 px-4 py-2 rounded-full card-base hover:bg-[var(--brand)] hover:text-white transition-colors text-sm font-medium focus:ring-2 focus:ring-brand focus:outline-none"
              >
                <span className="font-mono text-xs opacity-50">{profile.logo}</span>
                {profile.name}
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
