import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Button } from '../ui/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Hero() {
  const reducedMotion = useReducedMotion();

  const headlineWords = ['Software Engineer,', 'Python Automation,', 'DevOps & CI/CD.'];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-5 md:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-subtle bg-white/[0.03] text-[11px] font-medium tracking-wider uppercase text-text-secondary mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {siteConfig.availability}
              </span>
            </motion.div>

            <h1
              id="hero-heading"
              className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold tracking-tight leading-[1.08] mb-6"
            >
              {headlineWords.map((line, i) => (
                <motion.span
                  key={i}
                  className="block"
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {i === 0 ? (
                    <span className="text-gradient">{line}</span>
                  ) : (
                    <span className={i === 2 ? 'text-gradient-accent' : 'text-text'}>
                      {line}
                    </span>
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="text-base md:text-lg text-text-secondary leading-relaxed max-w-lg mb-8"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              I&apos;m <span className="text-text font-medium">{siteConfig.shortName}</span>, a
              Software Engineer with one year of experience at Cisco, focused on Python automation,
              CI/CD workflows, cloud-native deployments, and reliable software delivery.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3 mb-8"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button href="#projects" variant="primary" magnetic>
                View My Work
              </Button>
              <Button href={siteConfig.resumePath} variant="secondary" magnetic download>
                <Download size={16} aria-hidden="true" />
                Download Resume
              </Button>
            </motion.div>

            <motion.p
              className="text-sm text-text-secondary/70 font-mono tracking-wide"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.75 }}
            >
              {siteConfig.techStack}
            </motion.p>
          </div>

          {/* Right visual */}
          <motion.div
            className="mt-8 lg:mt-0 flex justify-center"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-full max-w-[390px]">
              <div className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-bg-card p-2 shadow-2xl">
                <div className="aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-white/[0.04]">
                  <img
                    src="/images/profile.jpeg"
                    alt="Sujith Reddy Sama"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-3 py-4">
                  <div>
                    <p className="text-sm font-semibold text-text">Sujith Reddy Sama</p>
                    <p className="mt-1 text-xs text-text-secondary">Software Engineer</p>
                  </div>
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[10px] font-mono text-accent-light">
                    Python · DevOps
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-5 hidden sm:block rounded-xl border border-white/10 bg-bg-card/95 px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-[10px] uppercase tracking-wider text-text-secondary">Focus</p>
                <p className="mt-1 text-xs font-medium text-text">Automation · CI/CD · Cloud</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-text-secondary/50"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          aria-hidden="true"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          {!reducedMotion && (
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <ArrowDown size={16} />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
