import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { useEffect } from 'react';
import type { Project } from '../../types';
import { ProjectPreview } from './ProjectPreview';
import { Button } from './Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative w-full max-w-3xl max-h-[92vh] sm:max-h-[85vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border-subtle bg-bg-card shadow-2xl"
            initial={reducedMotion ? false : { opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/[0.06] text-text-secondary hover:text-text hover:bg-white/[0.1] transition-colors"
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <ProjectPreview project={project} className="rounded-none sm:rounded-t-2xl" />

            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h2 id="project-modal-title" className="text-2xl md:text-3xl font-semibold text-text mb-2">
                  {project.title}
                </h2>
                <p className="text-text-secondary leading-relaxed">{project.shortDescription}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-accent mb-2">
                    Problem
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-accent mb-2">
                    Approach
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{project.approach}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-accent mb-3">
                  Key Features
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span className="text-accent mt-1">▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-accent mb-3">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-mono border-subtle bg-white/[0.03] text-text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {project.githubUrl ? (
                  <Button href={project.githubUrl} variant="primary" magnetic>
                    <GitHubIcon size={16} aria-hidden="true" />
                    View on GitHub
                  </Button>
                ) : (
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm text-text-secondary/50 border border-white/[0.06] bg-white/[0.02]">
                    <GitHubIcon size={16} aria-hidden="true" />
                    GitHub — Coming Soon
                  </span>
                )}
                {project.liveUrl ? (
                  <Button href={project.liveUrl} variant="secondary" magnetic>
                    <ExternalLink size={16} aria-hidden="true" />
                    Live Demo
                  </Button>
                ) : (
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm text-text-secondary/50">
                    <ExternalLink size={16} aria-hidden="true" />
                    Demo — Coming Soon
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
