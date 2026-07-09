import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PrivacyPolicy() {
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
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Privacy Policy</h1>
            <p className="text-[var(--text-muted)]">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
          </div>

          <div className="card-base p-8 md:p-12 space-y-8 prose prose-invert max-w-none text-[var(--text-secondary)]">
            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">1. Introduction</h2>
              <p>
                Welcome to Om Koshti's personal portfolio website. This Privacy Policy explains how I collect, use, and protect any information that you give when you use this website.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">2. Information Collection</h2>
              <p>
                This website is primarily a static portfolio. I do not actively collect personal data from visitors. If you choose to contact me via email, phone, or the Google Form linked in the contact section, the information you provide (such as your name, email address, and inquiry details) will be used solely for the purpose of responding to your request.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">3. Third-Party Services</h2>
              <p>
                This website may use third-party services (such as Google Fonts or analytics tools) that collect standard internet log information and details of visitor behavior patterns. This information is processed in a way which does not identify anyone.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">4. Security</h2>
              <p>
                I am committed to ensuring that your information is secure. While no data transmission over the Internet can be guaranteed to be 100% secure, I use industry-standard measures to protect any information you share with me.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">5. Changes to This Policy</h2>
              <p>
                I may update this Privacy Policy from time to time. Any changes will be reflected on this page. You are advised to review this page periodically for any changes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">6. Contact</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact me at: <a href="mailto:omkoshti8@gmail.com" className="text-[var(--brand)] hover:underline">omkoshti8@gmail.com</a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
