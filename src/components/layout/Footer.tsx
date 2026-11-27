import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { siteConfig } from '../../data/site';

export function Footer() {
  const socialLinks = [
    { icon: GitHubIcon, label: 'GitHub', href: siteConfig.github },
    { icon: LinkedInIcon, label: 'LinkedIn', href: siteConfig.linkedin },
    { icon: Mail, label: 'Email', href: siteConfig.email ? `mailto:${siteConfig.email}` : '' },
  ].filter((link) => link.href);

  return (
    <footer className="py-12 px-5 md:px-8 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-base font-semibold text-text">{siteConfig.shortName}</p>
            <p className="text-sm text-text-secondary">{siteConfig.role}</p>
          </div>

          {socialLinks.length > 0 && (
            <nav aria-label="Social links">
              <ul className="flex items-center gap-4">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-white/[0.04] transition-colors"
                      aria-label={label}
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <p className="text-center md:text-left text-xs text-text-secondary/50 mt-8">
          © {new Date().getFullYear()} {siteConfig.shortName}. Built with React.
        </p>
      </div>
    </footer>
  );
}
