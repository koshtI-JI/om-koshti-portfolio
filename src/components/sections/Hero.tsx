import { motion, useScroll, useTransform } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Code2 } from 'lucide-react';
import { AnimatedText } from '../ui/AnimatedText';
import { MagneticButton } from '../ui/MagneticButton';
import { useEffect, useState, useRef } from 'react';

const roles = ["SAP ABAP Developer", "React.js Developer", "Frontend Engineer"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <motion.div 
        className="hero-ambient" 
        style={{ y: yBackground }}
      />
      
      <motion.div 
        style={{ y: yContent, opacity: opacityContent }}
        className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10"
      >
        
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start space-y-6 text-center lg:text-left order-last lg:order-first">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full card-base text-sm font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Shipping production-ready code.
          </motion.div>

          <div className="space-y-2">
            <p className="text-xl md:text-2xl font-medium text-[var(--text-muted)]">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter">
              Om Koshti
            </h1>
            <div className="h-[40px] overflow-hidden">
              <motion.div
                key={roleIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="text-2xl md:text-3xl font-display font-medium text-gradient"
              >
                {roles[roleIndex]}
              </motion.div>
            </div>
          </div>

          <AnimatedText 
            text="SAP ABAP & React.js Developer based in Jabalpur, Madhya Pradesh. I build reliable enterprise SAP programs and scalable modern web applications."
            className="text-[var(--text-muted)] text-lg max-w-lg leading-relaxed"
          />

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a href="#projects">
              <MagneticButton className="btn-primary px-8 py-4 rounded-full flex items-center gap-2 group">
                View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>
            </a>
            <a href="#contact">
              <MagneticButton className="btn-secondary px-8 py-4 rounded-full">
                Hire Me
              </MagneticButton>
            </a>
          </div>

          <div className="flex items-center gap-4 pt-8">
            <a href="https://github.com/koshtI-JI" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="p-3 rounded-full card-base hover:bg-[var(--brand)] hover:text-white transition-colors focus:ring-2 focus:ring-brand focus:outline-none">
              <Github className="w-5 h-5 icon-github icon-glow" aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/om-koshti" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="p-3 rounded-full card-base hover:bg-[var(--brand)] hover:text-white transition-colors focus:ring-2 focus:ring-brand focus:outline-none">
              <Linkedin className="w-5 h-5 icon-contact icon-glow" aria-hidden="true" />
            </a>
            <a href="mailto:omkoshti8@gmail.com" aria-label="Email Om Koshti" className="p-3 rounded-full card-base hover:bg-[var(--brand)] hover:text-white transition-colors focus:ring-2 focus:ring-brand focus:outline-none">
              <Mail className="w-5 h-5 icon-contact icon-glow" aria-hidden="true" />
            </a>
            <a href="https://wa.me/916261537591" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Om Koshti" className="p-3 rounded-full card-base hover:bg-[var(--brand)] hover:text-white transition-colors font-medium focus:ring-2 focus:ring-brand focus:outline-none">
              WA
            </a>
          </div>
        </div>

        {/* Right Content - Abstract Visuals & Avatar */}
        <div className="relative h-[320px] sm:h-[450px] lg:h-[500px] flex items-center justify-center w-full mb-8 lg:mb-0 order-first lg:order-last mt-4 lg:mt-0">
          {/* Main central element (Avatar) */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.3)] border-4 border-[var(--border)] relative z-10 overflow-hidden group bg-[var(--card)] mx-auto"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand)]/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 mix-blend-overlay pointer-events-none"></div>
             <img 
               src="https://avatars.githubusercontent.com/koshtI-JI" 
               alt="Om Koshti, SAP ABAP and React.js Developer based in Jabalpur, Madhya Pradesh" 
               fetchPriority="high"
               decoding="async"
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0 relative z-10"
             />
          </motion.div>
          
          {/* Floating Orbiting Cards */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none scale-75 sm:scale-90 lg:scale-100"
          >
            <motion.div 
              style={{ rotate: -360 }} // Counter-rotate so content stays upright
              className="absolute -top-4 right-20 card-base px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg pointer-events-auto"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold">R</div>
              <div>
                <p className="text-sm font-bold">React.js</p>
                <p className="text-xs text-[var(--text-muted)]">Frontend</p>
              </div>
            </motion.div>

            <motion.div 
               style={{ rotate: -360 }}
              className="absolute bottom-10 left-10 card-base px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg pointer-events-auto"
            >
              <div className="w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center text-blue-400 font-bold">TS</div>
              <div>
                <p className="text-sm font-bold">TypeScript</p>
                <p className="text-xs text-[var(--text-muted)]">Type Safe</p>
              </div>
            </motion.div>
            
            <motion.div 
               style={{ rotate: -360 }}
              className="absolute top-1/2 -right-8 card-base px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg pointer-events-auto"
            >
              <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-500 font-bold">TW</div>
              <div>
                <p className="text-sm font-bold">Tailwind CSS</p>
                <p className="text-xs text-[var(--text-muted)]">Styling</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </motion.div>
    </section>
  );
}
