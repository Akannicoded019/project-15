import { useState } from 'react';
import { navigate } from '@/lib/router';

const SITES = [
  { path: '/pulse', name: 'Pulse', label: 'SaaS Analytics', tone: 'emerald' },
  { path: '/marcella', name: 'Marcella', label: 'Fine Dining', tone: 'amber' },
  { path: '/studio', name: 'Studio Vela', label: 'Creative Agency', tone: 'rose' },
  { path: '/form', name: 'Form & Field', label: 'Architecture', tone: 'stone' },
  { path: '/iron', name: 'Iron Doctrine', label: 'Strength Gym', tone: 'orange' },
] as const;

export function SiteSwitcher({ active }: { active: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2">
      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-neutral-950/85 p-1.5 shadow-2xl backdrop-blur-xl">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-white"
          aria-label="Back to portfolio"
        >
          <span className="text-white/45">AA</span>
        </button>
        <span className="h-4 w-px bg-white/15" />
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 transition-colors hover:bg-white/10"
          aria-expanded={open}
        >
          {SITES.find((s) => s.path === active)?.name ?? 'Sites'}
          <svg
            width="10"
            height="10"
            viewBox="0 0 12 12"
            className={`transition-transform ${open ? 'rotate-180' : ''}`}
          >
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute bottom-[110%] left-1/2 z-50 w-[260px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/95 p-1.5 shadow-2xl backdrop-blur-xl">
            {SITES.map((s) => (
              <button
                key={s.path}
                onClick={() => {
                  navigate(s.path);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                  s.path === active ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold text-white">{s.name}</span>
                  <span className="block text-[11px] uppercase tracking-wider text-white/45">
                    {s.label}
                  </span>
                </span>
                {s.path === active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
