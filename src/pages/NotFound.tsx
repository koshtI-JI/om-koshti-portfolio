import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
      <div className="max-w-xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="relative">
            <h1 className="text-8xl md:text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 select-none">
              404
            </h1>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent pointer-events-none" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold text-[var(--text-primary)]">
            Page Not Found
          </h2>
          
          <p className="text-[var(--text-secondary)] text-lg">
            The page you are looking for doesn't exist or has been moved.
          </p>
          
          <div className="pt-8">
            <Link 
              to="/" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--text-primary)] text-[var(--bg)] font-medium hover:scale-105 transition-transform duration-300 focus:ring-2 focus:ring-brand focus:outline-none"
            >
              <ArrowLeft className="w-5 h-5" /> Return Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
