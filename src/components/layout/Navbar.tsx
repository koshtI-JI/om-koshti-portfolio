import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { MagneticButton } from '../ui/MagneticButton';
import { cn } from '../../lib/utils';
import { useLocation, Link } from 'react-router-dom';

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);
  
  if (!time) return null;

  return (
    <div className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] border border-[var(--border)] rounded-full px-3 py-1 bg-[var(--card)]/50 backdrop-blur-md whitespace-nowrap ml-4 hover:text-[var(--text-primary)] transition-colors cursor-default">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
      📍 Jabalpur, IN • {time}
    </div>
  );
}

const NAV_LINKS = [
  { name: 'Home', href: '/#home', id: 'home' },
  { name: 'About', href: '/#about', id: 'about' },
  { name: 'Skills', href: '/#skills', id: 'skills' },
  { name: 'Experience', href: '/#experience', id: 'experience' },
  { name: 'Projects', href: '/projects', id: 'projects' },
  { name: 'Contact', href: '/#contact', id: 'contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Only track scroll on home page
      if (location.pathname !== '/') return;

      // Update active section based on scroll position
      const sections = NAV_LINKS.filter(link => link.href.startsWith('/#')).map(link => link.id);
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(current);
      } else if (window.scrollY < 100) {
        setActiveSection('home');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Update active section when route changes to projects
  useEffect(() => {
    if (location.pathname === '/projects') {
      setActiveSection('projects');
    } else if (location.pathname === '/') {
      if (!location.hash) setActiveSection('home');
    }
  }, [location.pathname, location.hash]);

  // Handle hash navigation
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.pathname, location.hash]);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled ? "bg-[var(--nav-bg)] border-[var(--nav-border)] backdrop-blur-xl shadow-sm py-3" : "py-5 bg-transparent border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/#home" aria-label="Go to Home" className="text-xl font-display font-bold tracking-tighter focus:ring-2 focus:ring-brand focus:outline-none rounded-sm">
            OM<span className="text-gradient">.</span>
          </Link>
          <LocalTime />
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center space-x-1 p-1 rounded-full border border-[var(--border)] bg-[var(--card)]/50 backdrop-blur-md">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              aria-current={activeSection === link.id ? 'page' : undefined}
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-colors rounded-full focus:ring-2 focus:ring-brand focus:outline-none",
                activeSection === link.id 
                  ? "text-white" 
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-[var(--brand)] rounded-full -z-10 shadow-[0_0_10px_var(--brand-glow)]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggle />
          <a href="https://drive.google.com/file/d/1E0waKORbB1dOhZ45ZarivWAf5ad7FSCU/view?usp=drive_link" target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            <MagneticButton type="button" className="btn-primary px-5 py-2.5 flex items-center gap-2 group text-sm focus:ring-2 focus:ring-brand focus:outline-none">
              Resume <ExternalLink className="w-4 h-4 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
            </MagneticButton>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center space-x-4">
          <ThemeToggle />
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 focus:ring-2 focus:ring-brand focus:outline-none rounded-md"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle Mobile Menu"
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-[var(--border)] p-6 flex flex-col space-y-4 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-medium py-2 border-b border-[var(--border)]",
                  activeSection === link.id ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a href="https://drive.google.com/file/d/1E0waKORbB1dOhZ45ZarivWAf5ad7FSCU/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3 rounded-full flex items-center justify-center gap-2 w-full mt-4 font-medium focus:ring-2 focus:ring-brand focus:outline-none">
              View Resume <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
