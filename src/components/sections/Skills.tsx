import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const categoryIcons: Record<string, string> = {
  languages: '{}',
  'ai-tools': '✦',
  'ai-development': '⌘',
  'version-control': '⑂',
  monitoring: '◉',
  core: '◈',
  devops: '☁',
};

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="skills" className="py-24 md:py-32 px-5 md:px-8 bg-bg-elevated/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Skills"
          title="Technologies I work with"
          description="A curated set of languages, frameworks, and tools I've applied across academic projects, internships, and personal development."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              className="group p-6 rounded-2xl border-subtle bg-bg-card/40 hover:bg-bg-card/80 hover:border-accent/20 transition-all duration-500"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: catIndex * 0.08, duration: 0.5 }}
              whileHover={reducedMotion ? {} : { y: -4 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-sm font-mono">
                  {categoryIcons[category.id] ?? '•'}
                </span>
                <h3 className="text-base font-semibold text-text">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/skill relative"
                    tabIndex={0}
                    role="button"
                    aria-label={`${skill.name}: ${skill.description}`}
                  >
                    <span className="inline-flex px-3 py-1.5 rounded-lg text-sm text-text-secondary bg-white/[0.04] border border-transparent group-hover/skill:border-accent/30 group-hover/skill:text-text group-hover/skill:bg-accent/10 transition-all duration-300 cursor-default">
                      {skill.name}
                    </span>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg bg-bg-card border-subtle text-xs text-text-secondary whitespace-nowrap opacity-0 pointer-events-none group-hover/skill:opacity-100 group-focus/skill:opacity-100 transition-opacity duration-200 z-10 hidden sm:block">
                      {skill.description}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
