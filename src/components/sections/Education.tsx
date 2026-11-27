import { educationItems } from '../../data/content';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';
import { GraduationCap } from 'lucide-react';

export function Education() {
  const primary = educationItems.find((e) => e.highlight);
  const secondary = educationItems.filter((e) => !e.highlight);

  return (
    <AnimatedSection className="py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Education"
          title="Academic foundation"
          description="My formal education in computer science and engineering."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          {primary && (
            <div className="lg:col-span-3 p-6 md:p-8 rounded-2xl border-subtle bg-bg-card/50 hover:border-accent/20 transition-colors duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <GraduationCap size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text mb-1">{primary.degree}</h3>
                  <p className="text-text-secondary">{primary.institution}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="px-3 py-1.5 rounded-full border-subtle bg-white/[0.03] text-text-secondary">
                  {primary.period}
                </span>
                <span className="px-3 py-1.5 rounded-full border-subtle bg-accent/10 text-accent font-medium">
                  {primary.score}
                </span>
              </div>
            </div>
          )}

          <div className="lg:col-span-2 flex flex-col gap-4">
            {secondary.map((item) => (
              <div
                key={item.degree}
                className="p-5 rounded-2xl border-subtle bg-bg-card/30 hover:bg-bg-card/50 transition-colors duration-300"
              >
                <h3 className="text-base font-semibold text-text mb-1">{item.degree}</h3>
                <p className="text-sm text-text-secondary mb-2">{item.institution}</p>
                <span className="text-sm text-text-secondary/80">{item.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
