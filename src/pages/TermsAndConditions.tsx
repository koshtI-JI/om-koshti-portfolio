import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TermsAndConditions() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <Link to="/" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--brand)] transition-colors mb-8 focus:ring-2 focus:ring-brand focus:outline-none rounded-md px-2 py-1 -ml-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Terms & Conditions</h1>
            <p className="text-[var(--text-muted)]">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
          </div>

          <div className="card-base p-8 md:p-12 space-y-8 prose prose-invert max-w-none text-[var(--text-secondary)]">
            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">1. Acceptance of Terms</h2>
              <p>
                By accessing and using this portfolio website, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">2. Intellectual Property</h2>
              <p>
                The content, layout, design, data, databases, and graphics on this website are protected by intellectual property laws and are owned by Om Koshti, unless otherwise stated. The code snippets and open-source projects showcased may have their own respective licenses (e.g., MIT).
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">3. Use of Website</h2>
              <p>
                You may view, download for caching purposes only, and print pages from the website for your own personal use, subject to the restrictions set out below and elsewhere in these terms and conditions. You must not reproduce, duplicate, copy or otherwise exploit material on this website for a commercial purpose without express written consent.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">4. Limitations of Liability</h2>
              <p>
                The information on this website is provided "as is" without any representations or warranties, express or implied. Om Koshti makes no representations or warranties in relation to this website or the information and materials provided on this website.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">5. External Links</h2>
              <p>
                This website may contain links to external websites that are not provided or maintained by or in any way affiliated with me. Please note that I do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">6. Contact Information</h2>
              <p>
                If you have any questions or concerns regarding these Terms and Conditions, please contact me at: <a href="mailto:omkoshti8@gmail.com" className="text-[var(--brand)] hover:underline">omkoshti8@gmail.com</a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
