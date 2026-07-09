import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Home, User, Code2, Briefcase, Folder, Mail } from 'lucide-react';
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
    <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-[var(--text-muted)] border border-[var(--border)] rounded-full px-2 sm:px-3 py-1 bg-[var(--card)]/50 backdrop-blur-md whitespace-nowrap ml-2 sm:ml-4 hover:text-[var(--text-primary)] transition-colors cursor-default">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
      <span className="hidden sm:inline">📍 Jabalpur, IN • </span>
      <span className="sm:hidden">📍 </span>
      {time}
    </div>
  );
}

const NAV_LINKS = [
  { name: 'Home', href: '/#home', id: 'home', icon: Home },
  { name: 'About', href: '/#about', id: 'about', icon: User },
  { name: 'Skills', href: '/#skills', id: 'skills', icon: Code2 },
  { name: 'Experience', href: '/#experience', id: 'experience', icon: Briefcase },
  { name: 'Projects', href: '/projects', id: 'projects', icon: Folder },
  { name: 'Contact', href: '/#contact', id: 'contact', icon: Mail },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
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
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled ? "bg-[var(--nav-bg)] border-[var(--nav-border)] backdrop-blur-xl shadow-sm py-3" : "py-4 lg:py-5 bg-transparent border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/#home" aria-label="Go to Home" className="text-xl font-display font-bold tracking-tighter focus:ring-2 focus:ring-brand focus:outline-none rounded-sm">
              OM<span className="text-gradient">.</span>
            </Link>
            <LocalTime />
          </div>

          {/* Desktop Nav */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center space-x-1 p-1 rounded-full border border-[var(--border)] bg-[var(--card)]/50 backdrop-blur-md">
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

          <div className="flex items-center space-x-2 lg:space-x-4">
            <ThemeToggle />
            <MagneticButton 
              type="button" 
              onClick={() => window.open('https://drive.google.com/file/d/1E0waKORbB1dOhZ45ZarivWAf5ad7FSCU/view?usp=drive_link', '_blank', 'noopener,noreferrer')}
              className="btn-primary px-4 py-2 lg:px-5 lg:py-2.5 flex items-center gap-2 group text-xs lg:text-sm focus:ring-2 focus:ring-brand focus:outline-none"
            >
              Resume <ExternalLink className="w-3 h-3 lg:w-4 lg:h-4 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Dock */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-50">
        <nav className="flex items-center justify-between p-2 rounded-2xl border border-[var(--glass-border)] bg-[var(--card)]/80 backdrop-blur-xl shadow-2xl">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              aria-label={link.name}
              className={cn(
                "relative p-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-all w-full",
                activeSection === link.id 
                  ? "text-[var(--brand)]" 
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              {activeSection === link.id && (
                <motion.div
                  layoutId="mobileNavIndicator"
                  className="absolute inset-0 bg-[var(--brand)]/10 rounded-xl -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {link.icon && <link.icon className="w-5 h-5" />}
              <span className="text-[10px] font-medium hidden sm:block">{link.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
