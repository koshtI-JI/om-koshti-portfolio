import Tilt from 'react-parallax-tilt';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../../data/portfolio';
import { ExternalLink, Github, Activity, X, ArrowRight } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { useState, useEffect } from 'react';

// Extracted Modal component to ensure smooth exit animations without null errors
const ProjectModal = ({ project, onClose }: { project: typeof PROJECTS[0], onClose: () => void }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
        className="fixed inset-0 z-[99998] bg-black/80 backdrop-blur-2xl"
      />
      
      <div className="fixed inset-0 z-[99999] pointer-events-none flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12">
        <motion.div
          layoutId={`project-card-${project.id}`}
          className="w-full max-w-7xl h-[85vh] sm:h-[90vh] md:h-[90vh] glass rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] overflow-hidden pointer-events-auto flex flex-col relative shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <button
            onClick={onClose}
            aria-label="Close Project Modal"
            className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-3 md:p-4 rounded-full glass hover:bg-[var(--muted)] text-[var(--text-primary)] transition-all duration-300 hover:scale-110 shadow-2xl focus:ring-2 focus:ring-brand focus:outline-none"
          >
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <div className="overflow-y-auto w-full h-full pb-8 sm:pb-0">
            {/* Hero Image */}
            <div className="w-full h-[35vh] sm:h-[40vh] md:h-[50vh] lg:h-[65vh] relative overflow-hidden shrink-0">
              <motion.img 
                layoutId={`project-image-${project.id}`}
                src={project.image} 
                alt={`${project.title} — ${project.category} project built with ${project.tech.slice(0, 3).join(', ')}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--glass-bg)] via-[var(--glass-bg)]/80 to-transparent sm:via-[var(--glass-bg)]/40 backdrop-blur-[2px]" />
              
              <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full max-w-4xl z-10">
                <motion.div layoutId={`project-meta-${project.id}`} className="mb-3 md:mb-4">
                  <span className="text-[var(--brand)] font-medium text-xs md:text-sm tracking-widest uppercase bg-[var(--bg)]/80 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-[var(--border)] inline-block">
                    {project.category} {project.role && <span className="text-[var(--text-muted)] hidden sm:inline">• {project.role}</span>}
                  </span>
                </motion.div>
                <motion.h3 layoutId={`project-title-${project.id}`} className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold mb-4 sm:mb-6 md:mb-8 text-white drop-shadow-md">
                  {project.title}
                </motion.h3>
                
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-2 sm:mt-0">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                    <MagneticButton type="button" className="btn-primary w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-full flex items-center justify-center gap-2 font-medium text-white shadow-lg text-sm sm:text-base">
                      Live Preview <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                    </MagneticButton>
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                    <MagneticButton type="button" className="btn-secondary w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-full flex items-center justify-center gap-2 font-medium shadow-lg text-sm sm:text-base">
                      Source Code <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                    </MagneticButton>
                  </a>
                </div>
              </div>
            </div>

            {/* Details Content */}
            <div className="p-6 sm:p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-24">
              <div className="lg:col-span-2 space-y-12">
                <div>
                  <h4 className="text-xl font-display font-bold mb-4">Overview</h4>
                  <p className="text-[var(--text-muted)] text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {project.problem && (
                  <div>
                    <h4 className="text-xl font-display font-bold mb-4">The Problem</h4>
                    <p className="text-[var(--text-muted)] leading-relaxed">{project.problem}</p>
                  </div>
                )}
                
                {project.solution && (
                  <div>
                    <h4 className="text-xl font-display font-bold mb-4">The Solution</h4>
                    <p className="text-[var(--text-muted)] leading-relaxed">{project.solution}</p>
                  </div>
                )}

                {(project.architecture || project.optimization || project.lessonsLearned) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[var(--border)]">
                    {project.architecture && (
                      <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-2xl shadow-sm">
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-[var(--brand)]">Architecture</h4>
                        <p className="text-[var(--text-muted)] text-sm leading-relaxed">{project.architecture}</p>
                      </div>
                    )}
                    {project.optimization && (
                      <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-2xl shadow-sm">
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-[var(--brand)]">Optimization</h4>
                        <p className="text-[var(--text-muted)] text-sm leading-relaxed">{project.optimization}</p>
                      </div>
                    )}
                    {project.lessonsLearned && (
                      <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-2xl md:col-span-2 shadow-sm">
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-[var(--brand)]">Lessons Learned</h4>
                        <p className="text-[var(--text-muted)] text-sm leading-relaxed">{project.lessonsLearned}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-12">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-[var(--text-primary)]">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-full text-sm font-medium shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.metrics && (
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-[var(--text-primary)]">Key Metrics</h4>
                    <div className="space-y-4">
                      <div className="bg-[var(--card)] border border-[var(--border)] p-4 rounded-xl flex items-center justify-between shadow-sm">
                        <span className="text-sm font-medium text-[var(--text-muted)]">Performance</span>
                        <div className="flex items-center gap-2">
                          <Activity className="text-green-500 w-4 h-4" />
                          <span className="font-bold text-green-500">{project.metrics.performance}</span>
                        </div>
                      </div>
                      <div className="bg-[var(--card)] border border-[var(--border)] p-4 rounded-xl flex items-center justify-between shadow-sm">
                        <span className="text-sm font-medium text-[var(--text-muted)]">SEO</span>
                        <div className="flex items-center gap-2">
                          <Activity className="text-green-500 w-4 h-4" />
                          <span className="font-bold text-green-500">{project.metrics.seo}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export function Projects({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  
  const categories = ['All', 'Full Stack', 'Frontend', 'Landing Page'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Selected Work</p>
            {asPageHeading ? (
              <h1 className="text-3xl md:text-5xl font-display font-bold">Featured Projects</h1>
            ) : (
              <h2 className="text-3xl md:text-5xl font-display font-bold">Featured Projects</h2>
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:ring-2 focus:ring-brand focus:outline-none ${
                  filter === cat 
                    ? 'bg-[var(--brand)] text-white shadow-[0_0_15px_var(--brand-glow)]' 
                    : 'btn-secondary text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Luxury Minimal Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-16">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (index % 2) * 0.1 }}
              className="group cursor-pointer relative"
              onClick={() => setSelectedProject(project)}
              data-cursor="view"
            >
              <div className="absolute inset-0 bg-[var(--brand)] opacity-0 group-hover:opacity-10 blur-3xl rounded-[3rem] transition-opacity duration-1000 pointer-events-none"></div>
              
              <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500} glareEnable={true} glareMaxOpacity={0.15} glareColor="white" glarePosition="all" className="h-full rounded-3xl md:rounded-[2.5rem]">
                <motion.div 
                  layoutId={`project-card-${project.id}`}
                  className="relative overflow-hidden rounded-3xl md:rounded-[2.5rem] aspect-[4/3] bg-[var(--card)] border border-[var(--border)] shadow-lg hover:shadow-2xl transition-all duration-700 pointer-events-none"
                >
                <motion.img 
                  layoutId={`project-image-${project.id}`}
                  src={project.image} 
                  alt={`${project.title} — ${project.category} project built with ${project.tech.slice(0, 3).join(', ')}`}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-[0.16,1,0.3,1]"
                />
                
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-700" />
                
                {/* Content inside card: JUST the name */}
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                  <motion.h3 
                    layoutId={`project-title-${project.id}`}
                    className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                  >
                    {project.title}
                  </motion.h3>
                  
                  <div className="overflow-hidden h-0 group-hover:h-8 transition-all duration-700 ease-[0.16,1,0.3,1]">
                    <p className="text-white/80 flex items-center gap-2 text-sm font-medium mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      View Details <ArrowRight className="w-4 h-4" />
                    </p>
                  </div>
                </div>
              </motion.div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Luxury Modal Details */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
