/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SectionLoader } from './components/ui/SectionLoader';
import { SplashLoader } from './components/ui/SplashLoader';
import { CommandMenu } from './components/ui/CommandMenu';

// Pages
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(module => ({ default: module.ProjectsPage })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(module => ({ default: module.PrivacyPolicy })));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions').then(module => ({ default: module.TermsAndConditions })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

// ScrollToTop component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Separate component to use useLocation hook
function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      <div className="min-h-screen selection:bg-blue-500/30 selection:text-[var(--fg)]">
        <AnimatePresence>
          {showSplash && <SplashLoader onComplete={() => setShowSplash(false)} />}
        </AnimatePresence>

        {/* Noise overlay for premium texture */}
        <div className="noise-overlay" aria-hidden="true"></div>
        
        {/* Premium UI Features */}
        <CustomCursor />
        <ScrollProgress />
        <CommandMenu />
        
        <ScrollToTop />
        
        {/* Layout */}
        <Navbar />
        
        {/* Main Content */}
        <main id="main-content">
          <ErrorBoundary>
            <Suspense fallback={<SectionLoader />}>
              <AnimatedRoutes />
            </Suspense>
          </ErrorBoundary>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}



