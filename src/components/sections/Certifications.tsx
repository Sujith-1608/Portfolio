import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '../../data/content';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';

export function Certifications() {
  return (
    <AnimatedSection className="py-24 md:py-32 px-5 md:px-8 bg-bg-elevated/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Certifications"
          title="Continuous learning"
          description="Certifications and internships that expanded my skills beyond the classroom."
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="group p-5 md:p-6 rounded-2xl border-subtle bg-bg-card/40 hover:bg-bg-card/70 hover:border-accent/15 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-accent shrink-0 group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                  <Award size={18} aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-text mb-1 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-text-secondary mb-3">
                    {cert.organization} · {cert.year}
                  </p>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-light transition-colors"
                    >
                      View Certificate
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-sm text-text-secondary/50">
                      Certificate link not configured
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
