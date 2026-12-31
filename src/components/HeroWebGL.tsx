import { useEffect, useRef, useState } from 'react';
import { PerspectiveCamera, View } from '@react-three/drei';
import { Download } from 'lucide-react';
import { BudgyLogo } from './BudgyLogo';
import { BudgyHandheld3D } from '../three/BudgyHandheld3D';
import { StudioRig } from '../three/StudioRig';
import { APK_RELEASE_URL, APK_SIZE, APP_VERSION } from '../data/budgyContent';

const SCREEN_LABELS = ['Balance', 'Keypad', 'Forecast'] as const;

export function HeroWebGL() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const [screenIndex, setScreenIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      scrollProgressRef.current = progress;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const cycleScreen = () => setScreenIndex((prev) => (prev + 1) % SCREEN_LABELS.length);

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#ffd600] text-[#0a0b0e]"
    >
      {/* Minimal Buttermax-style floating header */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          aria-label="Budgy home"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform hover:scale-105"
        >
          <BudgyLogo size={36} variant="dark" />
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-[#0a0b0e] px-5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0a0b0e] sm:inline-flex">
          <span>Budgy</span>
          <span aria-hidden="true">·</span>
          <span>{APP_VERSION}</span>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <a
            href="#modules"
            className="inline-flex min-h-[38px] items-center rounded-full border border-[#0a0b0e]/40 px-3.5 text-xs font-bold uppercase tracking-wide text-[#0a0b0e] transition-colors hover:bg-[#0a0b0e] hover:text-[#ffd600]"
          >
            Modules
          </a>
          <a
            href="#specs"
            className="hidden min-h-[38px] items-center rounded-full border border-[#0a0b0e]/40 px-3.5 text-xs font-bold uppercase tracking-wide text-[#0a0b0e] transition-colors hover:bg-[#0a0b0e] hover:text-[#ffd600] sm:inline-flex"
          >
            Specs
          </a>
          <a
            href={APK_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0a0b0e] px-4 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#2457db]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>APK</span>
          </a>
        </nav>
      </header>

      {/* Centerpiece: Oversized edge-to-edge "Budgy" behind live WebGL 3D Handheld */}
      <div className="relative flex flex-1 items-center justify-center px-4">
        <h1 className="pointer-events-none select-none text-center text-[27vw] font-black leading-[0.86] tracking-[-0.06em] text-[#0a0b0e] sm:text-[23vw]">
          Budgy
        </h1>

        {/* Shared-Canvas 3D View portal floating directly in front of the wordmark */}
        <View className="absolute inset-0 z-10 mx-auto h-full w-full max-w-[720px]">
          <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={38} />
          <StudioRig accentColor="#2457db" />
          <BudgyHandheld3D
            screenIndex={screenIndex}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            onInteract={cycleScreen}
          />
        </View>
      </div>

      {/* Minimal bottom editorial bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a0b0e]">
            100% Offline Android Money Tracker
          </p>
          <p className="text-xs font-medium text-[#0a0b0e]/75">
            Signed release {APP_VERSION} ({APK_SIZE}) · Zero cloud servers
          </p>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Switch 3D handheld screen">
          {SCREEN_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setScreenIndex(idx)}
              aria-pressed={screenIndex === idx}
              className={`min-h-[44px] rounded-full px-4 text-xs font-bold transition-colors ${
                screenIndex === idx
                  ? 'bg-[#0a0b0e] text-[#ffd600]'
                  : 'border border-[#0a0b0e]/35 text-[#0a0b0e] hover:border-[#0a0b0e]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
