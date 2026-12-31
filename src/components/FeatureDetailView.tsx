import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Download, X } from 'lucide-react';
import { APK_RELEASE_URL, APK_SIZE, FEATURE_MODULES, type FeatureModule } from '../data/budgyContent';

interface FeatureDetailViewProps {
  module: FeatureModule;
  onClose: () => void;
  onNavigate: (next: FeatureModule) => void;
}

export function FeatureDetailView({ module, onClose, onNavigate }: FeatureDetailViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef
  });
  const deviceRotateX = useTransform(scrollYProgress, [0, 0.5], [0, 22]);
  const deviceScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [module.id]);

  const idx = FEATURE_MODULES.findIndex((m) => m.id === module.id);
  const prevMod = FEATURE_MODULES[(idx - 1 + FEATURE_MODULES.length) % FEATURE_MODULES.length];
  const nextMod = FEATURE_MODULES[(idx + 1) % FEATURE_MODULES.length];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="feature-detail-heading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      ref={scrollContainerRef}
      className="fixed inset-0 z-40 overflow-y-auto bg-[var(--bg-canvas)] text-[var(--text-primary)]"
    >
      {/* Top sticky action bar */}
      <div
        style={{ backgroundColor: module.accentBg, color: module.accentFg }}
        className="sticky top-0 z-20 border-b border-white/15 px-4 py-3 backdrop-blur-md sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-black/15 px-4 text-sm font-semibold text-white transition-colors hover:bg-black/30"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Budgy</span>
          </button>

          <span className="hidden text-xs font-bold tracking-[0.14em] opacity-90 sm:inline">
            {module.code} · {module.accentTag}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close feature detail"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-black/15 text-white hover:bg-black/30"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Saturated Case-Study Hero with 3D scroll-rotating screen */}
      <div
        style={{ backgroundColor: module.accentBg, color: module.accentFg }}
        className="relative overflow-hidden px-4 py-14 sm:px-8 md:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap text-[17vw] font-extrabold uppercase leading-none tracking-[-0.06em] text-white/[0.14]">
            {module.shortTitle}
          </span>
        </div>

        <div className="perspective-stage relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <h2
            id="feature-detail-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl"
          >
            {module.title}
          </h2>
          <p className="mt-3 max-w-xl text-base text-white/90 sm:text-lg">{module.summary}</p>

          <motion.div
            style={{ rotateX: deviceRotateX, scale: deviceScale }}
            className="preserve-3d mt-10 w-full max-w-md rounded-3xl border-[6px] border-[#0a0b0e] bg-[#0a0b0e] p-5 text-left text-white shadow-[0_32px_70px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between border-b border-[#252933] pb-3">
              <span className="text-sm font-semibold text-white">{module.screenPreview.header}</span>
              <span className="rounded bg-[#2457db] px-2 py-0.5 text-[11px] font-semibold text-white">
                {module.accentTag}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#252933] bg-[#14161b] p-4">
              <p className="text-xs text-[#98a0b2]">{module.screenPreview.metricLabel}</p>
              <p className="mt-1 text-3xl font-bold tracking-[-0.03em] text-white">
                {module.screenPreview.metricValue}
              </p>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              {module.screenPreview.rows.map((row) => {
                const toneColor =
                  row.tone === 'green'
                    ? 'text-[#4ade80]'
                    : row.tone === 'red'
                      ? 'text-[#f87171]'
                      : row.tone === 'amber'
                        ? 'text-[#fbbf24]'
                        : 'text-white';
                return (
                  <div
                    key={row.left}
                    className="flex items-center justify-between rounded-xl border border-[#252933] bg-[#14161b] px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{row.left}</p>
                      <p className="text-xs text-[#98a0b2]">{row.sub}</p>
                    </div>
                    <span className={`text-sm font-semibold ${toneColor}`}>{row.right}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Detailed specs & next/prev controls */}
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-8">
        <h3 className="text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
          What is built into this module
        </h3>

        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {module.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#2457db] text-white">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-[var(--text-primary)]">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(prevMod)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{prevMod.shortTitle}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextMod)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              <span>{nextMod.shortTitle}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href={APK_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2457db] px-5 text-sm font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download APK ({APK_SIZE})</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
