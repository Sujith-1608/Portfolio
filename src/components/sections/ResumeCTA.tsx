import { Download, Mail } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Button } from '../ui/Button';

export function ResumeCTA() {
  return (
    <AnimatedSection className="py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border-subtle bg-gradient-to-br from-bg-card via-bg-card/80 to-accent/[0.08] p-8 md:p-14 text-center">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 30% 50%, rgba(99,102,241,0.15) 0%, transparent 50%)`,
            }}
            aria-hidden="true"
          />

          <div className="relative">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
              Resume
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-text mb-4 tracking-tight">
              Want to know more?
            </h2>
            <p className="text-text-secondary text-base md:text-lg max-w-lg mx-auto mb-8 leading-relaxed">
              Download my resume and explore my experience, skills, and projects in detail.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href={siteConfig.resumePath} variant="primary" magnetic download>
                <Download size={16} aria-hidden="true" />
                Download Resume
              </Button>
              <Button href="#contact" variant="secondary" magnetic>
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
