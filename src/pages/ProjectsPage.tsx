import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Projects } from '../components/sections/Projects';

export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Projects | Om Koshti — SAP ABAP & React.js Developer';
    return () => {
      document.title = 'Om Koshti | SAP ABAP & React.js Developer in Jabalpur';
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="pt-24 pb-20 relative min-h-screen"
    >
      <div className="hero-ambient" aria-hidden="true"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 relative z-20">
        <Link 
          to="/" 
          className="inline-flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors font-medium tracking-widest text-xs uppercase px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--card)] backdrop-blur-md hover:shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
      
      {/* Include the original Projects component, but you can also add more upcoming projects here */}
      <Projects asPageHeading />
      
      {/* Upcoming Projects Section */}
      <section className="py-24 bg-[var(--muted)]/20 border-t border-[var(--border)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 space-y-4 text-center"
          >
            <p className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">What's Next</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold">Upcoming Projects</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.16,1,0.3,1] }}
              className="card-base p-10 relative overflow-hidden flex flex-col justify-between group border border-[var(--border)] hover:border-[var(--brand)]/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all duration-500 rounded-3xl min-h-[320px] hover:-translate-y-2"
            >
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-[var(--brand)]/10 blur-3xl rounded-full group-hover:bg-[var(--brand)]/30 transition-colors duration-700" />
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-[var(--brand)]/10 text-[var(--brand)] text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-[var(--brand)]/20 shadow-sm">Coming Soon</span>
                <h3 className="text-2xl font-display font-bold mb-4">AI Resume Builder</h3>
                <p className="text-[var(--text-muted)] leading-relaxed mb-8">A full-stack application that leverages LLMs to generate optimized resumes tailored to specific job descriptions.</p>
              </div>
              <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                <span className="px-4 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-medium rounded-full shadow-sm">Next.js</span>
                <span className="px-4 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-medium rounded-full shadow-sm">OpenAI</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16,1,0.3,1] }}
              className="card-base p-10 relative overflow-hidden flex flex-col justify-between group border border-[var(--border)] hover:border-[var(--brand)]/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all duration-500 rounded-3xl min-h-[320px] hover:-translate-y-2"
            >
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-[var(--brand)]/10 blur-3xl rounded-full group-hover:bg-[var(--brand)]/30 transition-colors duration-700" />
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-[var(--brand)]/10 text-[var(--brand)] text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-[var(--brand)]/20 shadow-sm">Coming Soon</span>
                <h3 className="text-2xl font-display font-bold mb-4">DevSpace Collaboration</h3>
                <p className="text-[var(--text-muted)] leading-relaxed mb-8">Real-time collaborative code editor and whiteboard for remote developer teams with WebRTC voice chat.</p>
              </div>
              <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                <span className="px-4 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-medium rounded-full shadow-sm">React</span>
                <span className="px-4 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-medium rounded-full shadow-sm">Socket.io</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16,1,0.3,1] }}
              className="card-base p-10 relative overflow-hidden flex flex-col justify-between group border border-[var(--border)] hover:border-[var(--brand)]/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all duration-500 rounded-3xl min-h-[320px] hover:-translate-y-2"
            >
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-[var(--brand)]/10 blur-3xl rounded-full group-hover:bg-[var(--brand)]/30 transition-colors duration-700" />
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-[var(--brand)]/10 text-[var(--brand)] text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-[var(--brand)]/20 shadow-sm">Coming Soon</span>
                <h3 className="text-2xl font-display font-bold mb-4">Personal Finance Tracker</h3>
                <p className="text-[var(--text-muted)] leading-relaxed mb-8">Secure financial dashboard with beautiful charts and insights using D3.js and Plaid API integration.</p>
              </div>
              <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                <span className="px-4 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-medium rounded-full shadow-sm">TypeScript</span>
                <span className="px-4 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-medium rounded-full shadow-sm">D3.js</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
