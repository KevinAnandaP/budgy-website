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
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#2457db] text-white"
    >
      {/* Minimal Buttermax-style floating header */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          aria-label="Budgy home"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform hover:scale-105"
        >
          <BudgyLogo size={36} variant="light" />
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-white/60 px-5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white sm:inline-flex">
          <span>Budgy</span>
          <span aria-hidden="true">·</span>
          <span>{APP_VERSION}</span>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <a
            href="#modules"
            className="inline-flex min-h-[38px] items-center rounded-full border border-white/45 px-3.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#2457db]"
          >
            Modules
          </a>
          <a
            href="#specs"
            className="hidden min-h-[38px] items-center rounded-full border border-white/45 px-3.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#2457db] sm:inline-flex"
          >
            Specs
          </a>
          <a
            href={APK_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold uppercase tracking-wide text-[#0a0b0e] transition-colors hover:bg-[#0a0b0e] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>APK</span>
          </a>
        </nav>
      </header>

      {/* Centerpiece: fully legible "Budgy" wordmark paired with unobstructed live WebGL 3D Handheld */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center gap-3 px-5 py-2 sm:px-8 lg:flex-row lg:justify-between lg:gap-6">
        <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="select-none text-[22vw] font-black leading-[0.86] tracking-[-0.06em] text-white sm:text-[18vw] lg:text-[12.5vw] xl:text-[11.5vw]">
            Budgy
          </h1>
          <p className="mt-2 hidden max-w-[360px] text-sm font-semibold leading-relaxed text-white/85 lg:block">
            Fast thumb keypad, honest multi-wallet balances, and custom date burn rate. Completely offline on Android.
          </p>
        </div>

        {/* Shared-Canvas 3D View portal placed in its own unobstructed column/row */}
        <div className="relative z-10 h-[46dvh] min-h-[280px] w-full max-w-[400px] sm:h-[50dvh] sm:max-w-[460px] lg:h-[62dvh] lg:max-h-[560px] lg:max-w-[540px] lg:flex-1">
          <View className="h-full w-full">
            <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={38} />
            <StudioRig accentColor="#60a5fa" />
            <BudgyHandheld3D
              screenIndex={screenIndex}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              onInteract={cycleScreen}
            />
          </View>
        </div>
      </div>

      {/* Minimal bottom editorial bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-white">
            100% Offline Android Money Tracker
          </p>
          <p className="text-xs font-medium text-white/85">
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
                  ? 'bg-white text-[#2457db]'
                  : 'border border-white/45 text-white hover:border-white'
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
