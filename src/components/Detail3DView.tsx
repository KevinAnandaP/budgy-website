import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Download, X } from 'lucide-react';
import { APK_RELEASE_URL, APK_SIZE, FEATURE_MODULES, type FeatureModule } from '../data/budgyContent';
import { getModulePath, isPlainLeftClick } from '../utils/moduleRoute';
import { FeatureObjectById } from '../three/ShowcaseObjects3D';
import { StudioRig } from '../three/StudioRig';

interface Detail3DViewProps {
  module: FeatureModule;
  onClose: () => void;
  onNavigate: (next: FeatureModule) => void;
}

export function Detail3DView({ module, onClose, onNavigate }: Detail3DViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRotRef = useRef(0);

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
    scrollRotRef.current = 0;
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [module.id]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    scrollRotRef.current = Math.min(1, Math.max(0, el.scrollTop / max));
  };

  const idx = FEATURE_MODULES.findIndex((m) => m.id === module.id);
  const prevMod = FEATURE_MODULES[(idx - 1 + FEATURE_MODULES.length) % FEATURE_MODULES.length];
  const nextMod = FEATURE_MODULES[(idx + 1) % FEATURE_MODULES.length];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-3d-heading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      ref={scrollContainerRef}
      onScroll={handleScroll}
      data-lenis-prevent
      style={{ backgroundColor: module.accentBg, WebkitOverflowScrolling: 'touch' }}
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain touch-pan-y text-white"
    >
      {/* Floating minimal case-study nav */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/35 bg-black/25 px-4 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0a0b0e]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <span className="hidden rounded-full border border-white/35 bg-black/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:inline-block">
          {module.code} · {module.accentTag}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0a0b0e]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Full-bleed Buttermax case-study hero: giant uppercase text behind scroll-rotating 3D WebGL model */}
      <div className="relative flex min-h-[72dvh] flex-col items-center justify-center overflow-hidden px-4 py-8 sm:min-h-[78dvh]">
        <h2
          id="detail-3d-heading"
          className="pointer-events-none select-none text-center text-[15vw] font-black uppercase leading-[0.88] tracking-[-0.06em] text-white sm:text-[12vw]"
        >
          {module.shortTitle}
        </h2>

        {/* Real WebGL 3D Object rotating vertically as you scroll — pointer-events-none so mobile touch scrolls freely */}
        <div className="pointer-events-none absolute inset-0 z-10 mx-auto h-full w-full max-w-[640px]">
          <Canvas
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
            style={{ pointerEvents: 'none', touchAction: 'pan-y' }}
          >
            <PerspectiveCamera makeDefault position={[0, 0, 5.1]} fov={38} />
            <StudioRig accentColor={module.accentBg} />
            <FeatureObjectById id={module.id} hovered scrollRotation={scrollRotRef} scale={1.15} />
          </Canvas>
        </div>

        <p className="pointer-events-none absolute inset-x-0 bottom-5 z-20 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 sm:text-xs">
          Scroll to rotate object &amp; read specs
        </p>
      </div>

      {/* Crisp light editorial sheet sliding up from the bottom (exact Buttermax Dreamkeys scroll feel) */}
      <div className="relative z-20 rounded-t-[36px] bg-[#f4f5f8] px-5 py-14 text-[#0a0b0e] shadow-[0_-24px_60px_rgba(0,0,0,0.3)] sm:px-10 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col gap-3 border-b border-[#d8dde8] pb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525968]">
              {module.code} · {module.title}
            </p>
            <p className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#0a0b0e] sm:text-4xl">
              {module.summary}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Live metric snapshot */}
            <div className="rounded-2xl border border-[#d8dde8] bg-white p-6 md:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#525968]">
                {module.screenPreview.metricLabel}
              </p>
              <p className="mt-1 text-3xl font-black tracking-[-0.04em] text-[#0a0b0e]">
                {module.screenPreview.metricValue}
              </p>
              <div className="mt-5 divide-y divide-[#e8ebf2]">
                {module.screenPreview.rows.map((r) => (
                  <div key={r.left} className="flex items-center justify-between py-2.5 text-sm">
                    <div>
                      <p className="font-semibold text-[#0a0b0e]">{r.left}</p>
                      <p className="text-xs text-[#525968]">{r.sub}</p>
                    </div>
                    <span className="font-bold text-[#0a0b0e]">{r.right}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real capabilities */}
            <ul className="flex flex-col gap-3.5 md:col-span-7">
              {module.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#d8dde8] bg-white p-4"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#2457db] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-[#0a0b0e]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8dde8] pt-8">
            <div className="flex items-center gap-2">
              <a
                href={getModulePath(prevMod.id)}
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    onNavigate(prevMod);
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0a0b0e]/25 bg-white px-4 text-xs font-bold uppercase tracking-wide text-[#0a0b0e] hover:bg-[#0a0b0e] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{prevMod.shortTitle}</span>
              </a>
              <a
                href={getModulePath(nextMod.id)}
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    onNavigate(nextMod);
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0a0b0e]/25 bg-white px-4 text-xs font-bold uppercase tracking-wide text-[#0a0b0e] hover:bg-[#0a0b0e] hover:text-white"
              >
                <span>{nextMod.shortTitle}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <a
              href={APK_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2457db] px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1d4ed8]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download APK ({APK_SIZE})</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
