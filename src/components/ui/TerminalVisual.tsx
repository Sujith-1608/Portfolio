import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const codeLines = [
  { indent: 0, parts: [{ text: 'class ', color: '#c084fc' }, { text: 'SoftwareEngineer', color: '#f472b6' }, { text: ':', color: '#a1a1aa' }] },
  { indent: 1, parts: [{ text: 'skills = ', color: '#a1a1aa' }, { text: "['Python', 'Java', 'SQL']", color: '#34d399' }] },
  { indent: 1, parts: [{ text: 'tools = ', color: '#a1a1aa' }, { text: "['Jenkins', 'Harness', 'Docker']", color: '#34d399' }] },
  { indent: 1, parts: [{ text: 'platform = ', color: '#a1a1aa' }, { text: "['Kubernetes', 'Helm']", color: '#34d399' }] },
  { indent: 1, parts: [{ text: 'return ', color: '#c084fc' }, { text: 'automate_and_deploy()', color: '#60a5fa' }] },
  { indent: 0, parts: [{ text: '# building reliable software', color: '#52525b' }] },
];

export function TerminalVisual() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0">
      <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-3xl scale-90" aria-hidden="true" />
      <motion.div
        className="relative border-subtle rounded-2xl overflow-hidden bg-bg-card/80 backdrop-blur-sm glow-accent"
        initial={reducedMotion ? false : { opacity: 0, y: 20, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: 1000 }}
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="ml-2 text-xs text-text-secondary font-mono">engineer.py</span>
        </div>
        <div className="p-5 font-mono text-[12px] md:text-[13px] leading-relaxed min-h-[250px]">
          {codeLines.map((line, i) => (
            <motion.div key={i} className="flex" initial={reducedMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}>
              <span className="w-6 text-text-secondary/40 select-none text-right mr-3">{i + 1}</span>
              <span style={{ paddingLeft: line.indent * 16 }}>
                {line.parts.map((part, j) => <span key={j} style={{ color: part.color }}>{part.text}</span>)}
              </span>
            </motion.div>
          ))}
          {!reducedMotion && <motion.span className="inline-block w-2 h-4 bg-accent ml-[52px] mt-1" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />}
        </div>
        <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.06] bg-white/[0.02] text-[11px] text-text-secondary font-mono">
          <span>Python · Java · SQL</span>
          <span className="text-accent">● Ready</span>
        </div>
      </motion.div>
      {!reducedMotion && (
        <>
          <motion.div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full border-subtle bg-bg-card/90 backdrop-blur-sm text-xs font-mono text-text-secondary" animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>Kubernetes</motion.div>
          <motion.div className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-full border-subtle bg-bg-card/90 backdrop-blur-sm text-xs font-mono text-text-secondary" animate={{ y: [0, 6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>Jenkins</motion.div>
        </>
      )}
      <img
        src="/images/profile.jpg"
        alt="Sujith Reddy Sama"
        className="absolute -top-9 right-8 w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-accent shadow-xl"
        onError={(event) => { event.currentTarget.style.display = 'none'; }}
      />
    </div>
  );
}
