import { useState, type FormEvent } from 'react';
import { Mail, Send, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { siteConfig } from '../../data/site';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';

export function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (siteConfig.email) {
      const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }

    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.email || 'Configure VITE_EMAIL',
      href: siteConfig.email ? `mailto:${siteConfig.email}` : undefined,
    },
    {
      icon: LinkedInIcon,
      label: 'LinkedIn',
      value: siteConfig.linkedin ? 'LinkedIn Profile' : 'Configure VITE_LINKEDIN_URL',
      href: siteConfig.linkedin || undefined,
    },
    {
      icon: GitHubIcon,
      label: 'GitHub',
      value: siteConfig.github ? 'GitHub Profile' : 'Configure VITE_GITHUB_URL',
      href: siteConfig.github || undefined,
    },
  ];

  return (
    <AnimatedSection id="contact" className="py-24 md:py-32 px-5 md:px-8 bg-bg-elevated/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Contact"
          title="Let's build something."
          description="I'm currently open to software engineering opportunities and interesting projects."
          align="center"
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 max-w-4xl mx-auto">
          {/* Contact info */}
          <div className="space-y-4">
            {contactLinks.map(({ icon: Icon, label, value, href }) => (
              <div key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 rounded-xl border-subtle bg-bg-card/40 hover:bg-bg-card/70 hover:border-accent/15 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      <p className="text-sm text-text group-hover:text-accent transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl border-subtle bg-bg-card/20 opacity-60">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center text-text-secondary">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      <p className="text-sm text-text-secondary">{value}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="flex items-center gap-2 px-4 text-sm text-text-secondary/60">
              <MapPin size={14} aria-hidden="true" />
              <span>Based in Hyderabad, India · Open to remote & on-site opportunities</span>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 rounded-2xl border-subtle bg-bg-card/40 space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-text mb-2">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text text-sm placeholder:text-text-secondary/40 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-text mb-2">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text text-sm placeholder:text-text-secondary/40 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-colors"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-text mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text text-sm placeholder:text-text-secondary/40 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-colors resize-none"
                placeholder="Tell me about the opportunity or project..."
              />
            </div>

            <Button type="submit" variant="primary" className="w-full" magnetic>
              <Send size={16} aria-hidden="true" />
              {submitted ? 'Message prepared!' : 'Send Message'}
            </Button>

            {!siteConfig.email && (
              <p className="text-xs text-text-secondary/50 text-center">
                Configure <code className="font-mono text-accent/70">VITE_EMAIL</code> to enable
                mailto delivery.
              </p>
            )}
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
