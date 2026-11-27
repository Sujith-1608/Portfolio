import type { Project } from '../../types';

interface ProjectPreviewProps {
  project: Project;
  className?: string;
}

export function ProjectPreview({ project, className = '' }: ProjectPreviewProps) {
  const { variant, accent } = project;

  return (
    <div
      className={`relative w-full aspect-[16/9] rounded-xl overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${accent}15 0%, #0a0a0a 100%)` }}
      aria-hidden="true"
    >
      {variant === 'dashboard' && <DashboardPreview accent={accent} />}
      {variant === 'interactive' && <InteractivePreview accent={accent} />}
      {variant === 'brand' && <BrandPreview accent={accent} />}
      {variant === 'api' && <ApiPreview accent={accent} />}
      {variant === 'booking' && <BookingPreview accent={accent} />}
      {project.image && (
        <img src={project.image} alt={`${project.title} screenshot`} className="absolute inset-0 w-full h-full object-contain bg-[#08090f]" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
      )}
      <div className="absolute inset-0 border border-white/[0.06] rounded-xl" />
    </div>
  );
}

function DashboardPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-4 flex flex-col gap-3">
      <div className="flex gap-2">
        <div className="h-2 w-16 rounded-full bg-white/10" />
        <div className="h-2 w-8 rounded-full bg-white/5" />
      </div>
      <div className="flex-1 grid grid-cols-3 gap-2">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-white/[0.06] p-2"
            style={{ background: i === 0 ? `${accent}20` : 'rgba(255,255,255,0.02)' }}
          >
            <div className="h-1.5 w-8 rounded bg-white/10 mb-2" />
            <div className="h-1 w-full rounded bg-white/5" />
          </div>
        ))}
      </div>
      <div className="h-16 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
        <div className="flex gap-1 mb-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-1 flex-1 rounded bg-white/5" />
          ))}
        </div>
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex gap-1 mb-0.5">
            <div className="h-1 w-1/4 rounded bg-white/10" />
            <div className="h-1 flex-1 rounded bg-white/5" />
          </div>
        ))}
      </div>
    </div>
  );
}

function InteractivePreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="w-24 h-24 rounded-2xl border-2 flex items-center justify-center text-2xl font-bold"
        style={{ borderColor: `${accent}60`, color: accent, background: `${accent}10` }}
      >
        ?
      </div>
      <div className="absolute bottom-6 left-6 right-6 flex justify-center gap-3">
        {['A', 'B', 'C'].map((l) => (
          <div
            key={l}
            className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-xs text-white/40"
          >
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="h-1/3 flex items-center justify-center" style={{ background: `${accent}15` }}>
        <div className="text-center">
          <div className="h-2 w-20 rounded-full mx-auto mb-2" style={{ background: accent }} />
          <div className="h-1.5 w-32 rounded-full bg-white/10 mx-auto" />
        </div>
      </div>
      <div className="flex-1 p-4 grid grid-cols-3 gap-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-2">
            <div className="w-full aspect-square rounded bg-white/5 mb-1" />
            <div className="h-1 w-2/3 rounded bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ApiPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-4 flex flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-3 w-full max-w-[200px]">
        <div className="flex-1 h-10 rounded-lg border border-white/10 bg-white/[0.03] px-3 flex items-center">
          <span className="text-[10px] text-white/30 font-mono">100 USD</span>
        </div>
        <div className="text-accent text-lg">→</div>
        <div
          className="flex-1 h-10 rounded-lg border px-3 flex items-center"
          style={{ borderColor: `${accent}40`, background: `${accent}10` }}
        >
          <span className="text-[10px] font-mono" style={{ color: accent }}>
            ₹8,340
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        {['USD', 'EUR', 'GBP'].map((c) => (
          <span
            key={c}
            className="px-2 py-1 rounded text-[9px] font-mono border border-white/10 text-white/40"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function BookingPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-4 flex flex-col gap-3">
      <div className="flex gap-2 items-center">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center gap-2 flex-1">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium"
              style={{
                background: step === 1 ? accent : 'rgba(255,255,255,0.05)',
                color: step === 1 ? '#fff' : 'rgba(255,255,255,0.3)',
              }}
            >
              {step}
            </div>
            {step < 3 && <div className="flex-1 h-px bg-white/10" />}
          </div>
        ))}
      </div>
      <div className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 space-y-2">
        <div className="h-16 rounded-lg bg-white/[0.04] border border-white/[0.05]" />
        <div className="h-2 w-3/4 rounded bg-white/10" />
        <div className="h-2 w-1/2 rounded bg-white/5" />
        <div
          className="h-7 w-24 rounded-lg mt-auto flex items-center justify-center text-[10px] text-white/80"
          style={{ background: accent }}
        >
          Book Now
        </div>
      </div>
    </div>
  );
}
