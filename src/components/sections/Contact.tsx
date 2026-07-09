import { motion } from 'motion/react';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="hero-ambient"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <h3 className="text-[var(--brand)] font-medium tracking-wider text-sm uppercase">Get in touch</h3>
          <h2 className="text-3xl md:text-5xl font-display font-bold">Let's build something amazing together.</h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 justify-center max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:w-1/2 space-y-8">
            <div className="card-base p-8 h-full">
              <h3 className="text-2xl font-display font-bold mb-6">Contact Information</h3>
              <p className="text-[var(--text-muted)] mb-8">
                I am currently open to full-time, freelance, and contract opportunities. Feel free to reach out via email or phone.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-[var(--muted)] text-[var(--brand)]">
                    <Mail className="w-5 h-5 icon-contact icon-glow" />
                  </div>
                  <div>
                    <h4 className="font-medium">Email</h4>
                    <a href="mailto:omkoshti8@gmail.com" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                      omkoshti8@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-[var(--muted)] text-[var(--brand)]">
                    <Phone className="w-5 h-5 icon-contact icon-glow" />
                  </div>
                  <div>
                    <h4 className="font-medium">Phone / WhatsApp</h4>
                    <a href="tel:+916261537591" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                      +91 6261537591
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-[var(--muted)] text-[var(--brand)]">
                    <MapPin className="w-5 h-5 icon-location icon-glow" />
                  </div>
                  <div>
                    <h4 className="font-medium">Location</h4>
                    <p className="text-[var(--text-muted)]">
                      Jabalpur, Madhya Pradesh, India<br/>
                      <span className="text-xs font-medium text-[var(--text-primary)] uppercase tracking-wider mt-1 block">Available for Remote / Relocation</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form CTA */}
          <div className="lg:w-1/2">
            <div className="card-base p-8 h-full flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-display font-bold">Project Inquiry</h3>
                <p className="text-[var(--text-muted)] leading-relaxed">
                  Ready to start a project? I use Google Forms to manage and track new inquiries securely. Click the button below to submit your project details, and I will get back to you within 24 hours.
                </p>
              </div>
              
              <div className="pt-4">
                <a href="https://forms.gle/V6o3dzUpqHRoS61G6" target="_blank" rel="noopener noreferrer">
                  <MagneticButton type="button" className="w-full btn-primary px-8 py-4 flex items-center justify-center gap-2 text-lg focus:ring-2 focus:ring-brand focus:outline-none">
                    Fill out Inquiry Form <ExternalLink className="w-5 h-5" aria-hidden="true" />
                  </MagneticButton>
                </a>
              </div>
              
              <p className="text-xs text-center text-[var(--text-muted)] pt-4">
                Alternatively, you can email me directly at omkoshti8@gmail.com.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
