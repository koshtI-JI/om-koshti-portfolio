import { Suspense, lazy } from 'react';
import { Hero } from '../components/sections/Hero';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { SectionLoader } from '../components/ui/SectionLoader';
import { Marquee } from '../components/ui/Marquee';
import { motion } from 'motion/react';
import { TechMarquee } from '../components/sections/TechMarquee';

const About = lazy(() => import('../components/sections/About').then(module => ({ default: module.About })));
const Skills = lazy(() => import('../components/sections/Skills').then(module => ({ default: module.Skills })));
const CodingProfiles = lazy(() => import('../components/sections/CodingProfiles').then(module => ({ default: module.CodingProfiles })));
const Services = lazy(() => import('../components/sections/Services').then(module => ({ default: module.Services })));
const Experience = lazy(() => import('../components/sections/Experience').then(module => ({ default: module.Experience })));
const DevelopmentProcess = lazy(() => import('../components/sections/DevelopmentProcess').then(module => ({ default: module.DevelopmentProcess })));
const PromptEngineering = lazy(() => import('../components/sections/PromptEngineering').then(module => ({ default: module.PromptEngineering })));
const Certifications = lazy(() => import('../components/sections/Certifications').then(module => ({ default: module.Certifications })));
const ResumeCTA = lazy(() => import('../components/sections/ResumeCTA').then(module => ({ default: module.ResumeCTA })));
const Contact = lazy(() => import('../components/sections/Contact').then(module => ({ default: module.Contact })));

// Let's create a minimal Projects section to redirect to the new page
import { ArrowRight, Code2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MagneticButton } from '../components/ui/MagneticButton';

function ProjectsPreview() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[var(--brand)]/5 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[var(--border)] to-transparent opacity-50" aria-hidden="true" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 space-y-6"
        >
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[var(--brand)] inline-block"></span>
            <h3 className="text-[var(--brand)] font-bold tracking-widest text-xs uppercase">Selected Work</h3>
            <span className="w-8 h-[1px] bg-[var(--brand)] inline-block"></span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">Featured Projects</h2>
          <p className="text-[var(--text-muted)] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Explore my latest work, including full-stack applications, front-end experiences, and conceptual designs.
          </p>
        </motion.div>
        
        <div className="group">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton 
              onClick={() => navigate('/projects')}
              className="btn-primary px-10 py-5 text-lg flex items-center gap-4 rounded-full font-medium shadow-[0_0_30px_rgba(var(--brand-rgb),0.2)] hover:shadow-[0_0_50px_rgba(var(--brand-rgb),0.4)] transition-shadow duration-500"
            >
              <Code2 className="w-6 h-6" /> Explore Case Studies <ArrowRight className="w-6 h-6 transform group-hover:translate-x-2 transition-transform duration-300" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <ErrorBoundary>
        <Hero />
      </ErrorBoundary>
      
      <TechMarquee />
      
      <ErrorBoundary>
        <Suspense fallback={<SectionLoader />}>
          <About />
          <Skills />
          <CodingProfiles />
          <Services />
          <PromptEngineering />
          <Experience />
          <DevelopmentProcess />
          
          <ProjectsPreview />
          
          <Certifications />
          <ResumeCTA />
          
          <div className="py-24">
            <Marquee />
          </div>
          
          <Contact />
        </Suspense>
      </ErrorBoundary>
    </motion.div>
  );
}
