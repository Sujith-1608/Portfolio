import { GitBranch, Code2 } from 'lucide-react';
import { GitHubIcon } from '../ui/SocialIcons';
import { projects } from '../../data/projects';
import { siteConfig } from '../../data/site';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';

export function GitHubSection() {
  const hasGithub = Boolean(siteConfig.github);

  return (
    <AnimatedSection className="py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Developer"
          title="Building in public"
          description="Selected repositories from my project work. Connect your GitHub profile via environment variables to enable live integration."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Profile card */}
          <div className="lg:col-span-2 p-6 rounded-2xl border-subtle bg-bg-card/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/30 to-accent/5 border border-accent/20 flex items-center justify-center">
                <GitHubIcon size={28} className="text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">
                  {siteConfig.githubUsername || siteConfig.shortName}
                </h3>
                <p className="text-sm text-text-secondary">{siteConfig.role}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Code2, label: 'Projects', value: `${projects.length}` },
                { icon: GitBranch, label: 'Stack', value: 'DevOps' },
                { icon: GitHubIcon, label: 'Focus', value: 'Python' },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-center"
                >
                  <Icon size={16} className="text-accent mx-auto mb-1" aria-hidden="true" />
                  <p className="text-sm font-semibold text-text">{value}</p>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {hasGithub ? (
              <Button href={siteConfig.github} variant="primary" className="w-full" magnetic>
                <GitHubIcon size={16} aria-hidden="true" />
                View GitHub Profile
              </Button>
            ) : (
              <p className="text-sm text-text-secondary/60 text-center py-3">
                Set <code className="text-accent/80 font-mono text-xs">VITE_GITHUB_URL</code> in
                your environment to link your profile.
              </p>
            )}
          </div>

          {/* Repository list */}
          <div className="lg:col-span-3 space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group p-5 rounded-xl border-subtle bg-bg-card/30 hover:bg-bg-card/60 hover:border-accent/15 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h4 className="text-base font-medium text-accent group-hover:text-accent-light transition-colors truncate">
                      {project.title}
                    </h4>
                    <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[11px] font-mono text-text-secondary bg-white/[0.04] border border-white/[0.05]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-white/[0.04] transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GitHubIcon size={18} />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Contribution-style visual placeholder */}
            <div className="p-5 rounded-xl border-subtle bg-bg-card/20">
              <p className="text-xs text-text-secondary/60 mb-3 font-mono">
                Activity overview
              </p>
              <div className="grid grid-cols-[repeat(26,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
                {[...Array(104)].map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-[2px]"
                    style={{
                      background: `rgba(99, 102, 241, ${[0.05, 0.1, 0.2, 0.35, 0.5][i % 5]})`,
                    }}
                  />
                ))}
              </div>
              <p className="text-[11px] text-text-secondary/40 mt-3">
                Decorative visualization — not live GitHub data
              </p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
