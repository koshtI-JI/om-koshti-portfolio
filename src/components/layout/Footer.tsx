import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter focus:ring-2 focus:ring-brand focus:outline-none rounded-sm">
            OM<span className="text-gradient">.</span>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 text-[var(--text-muted)] text-sm text-center md:text-left">
          <div>
            &copy; {currentYear} Om Koshti. All rights reserved. <br/>
            Crafted with React, TypeScript & Tailwind CSS.
          </div>
          <div className="flex items-center gap-3 md:ml-4 md:border-l md:border-[var(--border)] md:pl-4">
            <Link to="/privacy-policy" className="hover:text-[var(--text-primary)] hover:underline transition-colors focus:ring-2 focus:ring-brand focus:outline-none rounded-sm">Privacy Policy</Link>
            <span aria-hidden="true">•</span>
            <Link to="/terms" className="hover:text-[var(--text-primary)] hover:underline transition-colors focus:ring-2 focus:ring-brand focus:outline-none rounded-sm">Terms & Conditions</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/koshtI-JI" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[var(--text-muted)] hover:text-[var(--brand)] transition-colors p-2">
            <Github className="w-5 h-5 icon-github icon-glow" />
          </a>
          <a href="https://www.linkedin.com/in/om-koshti" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[var(--text-muted)] hover:text-[var(--brand)] transition-colors p-2">
            <Linkedin className="w-5 h-5 icon-contact icon-glow" />
          </a>
          <a href="mailto:omkoshti8@gmail.com" aria-label="Email" className="text-[var(--text-muted)] hover:text-[var(--brand)] transition-colors p-2">
            <Mail className="w-5 h-5 icon-contact icon-glow" />
          </a>
        </div>
      </div>
    </footer>
  );
}
