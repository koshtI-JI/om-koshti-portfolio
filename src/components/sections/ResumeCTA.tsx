import { motion } from 'motion/react';
import { FileText, ExternalLink, Briefcase } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';

export function ResumeCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <Briefcase className="w-4 h-4" />
              Available for Hire
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Looking for a React Developer?</h2>
            <p className="text-white/80 text-lg leading-relaxed max-w-lg">
              Let's discuss how my frontend expertise and AI-accelerated workflows can help your engineering team ship high-quality products faster.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="px-8 py-4 bg-white text-blue-700 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-xl hover:shadow-2xl focus:ring-2 focus:ring-white focus:outline-none">
                Let's Discuss Your Project
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3 w-full"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl text-center space-y-6 relative overflow-hidden group shadow-2xl">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 transition-transform duration-500 border border-white/20">
                <FileText className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white mb-2">Resume Overview</h3>
                <p className="text-white/70 text-sm">Download my complete resume (PDF) including full work history, education, and technical skills.</p>
              </div>
              <MagneticButton 
                onClick={() => window.open('https://drive.google.com/file/d/1E0waKORbB1dOhZ45ZarivWAf5ad7FSCU/view?usp=drive_link', '_blank', 'noopener,noreferrer')}
                className="w-full bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 font-medium transition-colors border border-white/10 shadow-lg focus:ring-2 focus:ring-white focus:outline-none"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" /> View Resume
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
