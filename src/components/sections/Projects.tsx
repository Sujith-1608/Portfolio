import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import type { Project } from '../../types';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectPreview } from '../ui/ProjectPreview';
import { ProjectModal } from '../ui/ProjectModal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reducedMotion = useReducedMotion();
  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <>
      <AnimatedSection id="projects" className="py-24 md:py-32 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Projects"
            title="Software I've built"
            description="Real projects that demonstrate problem-solving, full-stack development, and attention to engineering detail."
          />

          {/* Featured project */}
          <motion.button
            type="button"
            className="w-full text-left group mb-6 rounded-2xl border-subtle bg-bg-card/30 overflow-hidden hover:border-accent/25 hover:bg-bg-card/50 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setSelectedProject(featured)}
            whileHover={reducedMotion ? {} : { y: -2 }}
            aria-label={`View details for ${featured.title}`}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-6 md:p-8 flex flex-col justify-center order-2 lg:order-1">
                <span className="text-xs font-medium uppercase tracking-wider text-accent mb-3">
                  Featured Project
                </span>
                <h3 className="text-2xl md:text-3xl font-semibold text-text mb-3 group-hover:text-gradient-accent transition-all">
                  {featured.title}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {featured.shortDescription}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {featured.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-text-secondary bg-white/[0.04] border border-transparent group-hover:border-white/[0.08] transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:gap-2.5 transition-all">
                  View case study
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
              <div className="order-1 lg:order-2 p-4 md:p-6">
                <ProjectPreview
                  project={featured}
                  className="group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
            </div>
          </motion.button>

          {/* Project grid */}
          <div className="grid md:grid-cols-2 gap-5">
            {rest.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                className="text-left group rounded-2xl border-subtle bg-bg-card/30 overflow-hidden hover:border-accent/20 hover:bg-bg-card/50 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                onClick={() => setSelectedProject(project)}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={reducedMotion ? {} : { y: -4 }}
                aria-label={`View details for ${project.title}`}
              >
                <div className="p-4 pb-0">
                  <ProjectPreview project={project} />
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-lg font-semibold text-text group-hover:text-gradient-accent transition-all">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-text-secondary group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-text-secondary bg-white/[0.04]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
