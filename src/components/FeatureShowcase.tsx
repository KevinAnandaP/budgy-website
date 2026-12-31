import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURE_MODULES, type FeatureModule } from '../data/budgyContent';

interface FeatureShowcaseProps {
  onSelectFeature: (mod: FeatureModule) => void;
}

function TiltFeatureCard({
  mod,
  onSelect
}: {
  mod: FeatureModule;
  onSelect: (m: FeatureModule) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(mod)}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="perspective-stage group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-shadow hover:shadow-2xl"
    >
      {/* Tactile color stage with miniature live-data UI object */}
      <div
        style={{ backgroundColor: mod.accentBg, color: mod.accentFg }}
        className="relative flex h-56 w-full flex-col justify-between overflow-hidden p-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-[0.14em] opacity-90">{mod.code} · {mod.accentTag}</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/20 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        {/* Mini floating screen preview */}
        <div className="mt-3 rounded-xl border border-white/15 bg-[#0a0b0e]/90 p-3.5 text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-medium text-[#98a0b2]">{mod.screenPreview.metricLabel}</span>
            <span className="text-base font-bold tracking-[-0.03em] text-white">
              {mod.screenPreview.metricValue}
            </span>
          </div>
          <div className="mt-2.5 flex flex-col gap-1.5 border-t border-white/10 pt-2">
            {mod.screenPreview.rows.slice(0, 2).map((row) => (
              <div key={row.left} className="flex items-center justify-between text-[11px]">
                <span className="truncate text-white/85">{row.left}</span>
                <span className="shrink-0 font-semibold text-white">{row.right}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial card body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div>
          <h3 className="text-xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
            {mod.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {mod.summary}
          </p>
        </div>
        <span className="text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 group-hover:decoration-current">
          Inspect module
        </span>
      </div>
    </motion.button>
  );
}

export function FeatureShowcase({ onSelectFeature }: FeatureShowcaseProps) {
  return (
    <section
      id="features"
      className="relative bg-[var(--bg-canvas)] py-20 text-[var(--text-primary)] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Inside Budgy v1.4.0
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              Six focused modules. Click any card to inspect.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            Every screen is designed for one-handed Android use, offline SQLite speed, and clear numbers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_MODULES.map((mod) => (
            <TiltFeatureCard key={mod.id} mod={mod} onSelect={onSelectFeature} />
          ))}
        </div>
      </div>
    </section>
  );
}
