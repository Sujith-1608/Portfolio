import { journeyItems } from '../../data/content';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';

export function Journey() {
  return (
    <AnimatedSection id="journey" className="py-24 md:py-32 px-5 md:px-8 bg-bg-elevated/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Experience"
          title="My journey"
          description="Internships, independent project work, and hands-on software engineering experience."
        />

        <div className="relative max-w-2xl">
          {/* Timeline line */}
          <div
            className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {journeyItems.map((item, index) => (
              <div key={index} className="relative pl-8 md:pl-12">
                {/* Dot */}
                <div
                  className="absolute left-0 top-1.5 w-[15px] h-[15px] md:w-[23px] md:h-[23px] rounded-full border-2 border-accent/40 bg-bg flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent" />
                </div>

                <p className="text-sm font-mono text-accent mb-1">{item.year}</p>
                <h3 className="text-lg md:text-xl font-semibold text-text mb-2">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
