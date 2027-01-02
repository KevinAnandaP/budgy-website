import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PerspectiveCamera, View } from '@react-three/drei';
import { Download } from 'lucide-react';
import gsap from 'gsap';
import { BudgyLogo } from './BudgyLogo';
import { BudgyHandheld3D } from '../three/BudgyHandheld3D';
import { StudioRig } from '../three/StudioRig';
import { APK_RELEASE_URL, APK_SIZE, APP_VERSION } from '../data/budgyContent';

const SCREEN_LABELS = ['Balance', 'Keypad', 'Forecast'] as const;
const WORDMARK_LETTERS = ['B', 'u', 'd', 'g', 'y'] as const;

interface HeroWebGLProps {
  playIntro?: boolean;
  onIntroComplete?: () => void;
}

export function HeroWebGL({ playIntro = false, onIntroComplete }: HeroWebGLProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const introProgressRef = useRef<number>(playIntro ? 0 : 1);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);
  const onIntroCompleteRef = useRef(onIntroComplete);
  onIntroCompleteRef.current = onIntroComplete;

  const [screenIndex, setScreenIndex] = useState(0);

  const skipIntro = useCallback(() => {
    const tl = timelineRef.current;
    if (tl && !completedRef.current) {
      tl.progress(1);
    }
  }, []);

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

  useLayoutEffect(() => {
    if (!playIntro) {
      introProgressRef.current = 1;
      timelineRef.current = null;
      return;
    }

    const sectionEl = sectionRef.current;
    const logoEl = logoRef.current;
    const wordEl = wordmarkRef.current;
    const curtainEl = curtainRef.current;
    const accentLineEl = accentLineRef.current;
    const skipBtnEl = skipBtnRef.current;

    if (!sectionEl || !logoEl || !wordEl || !curtainEl) {
      introProgressRef.current = 1;
      onIntroCompleteRef.current?.();
      return;
    }

    completedRef.current = false;
    introProgressRef.current = 0;

    const letterEls = Array.from(
      wordEl.querySelectorAll<HTMLElement>('[data-intro-letter]')
    );
    const chromeEls = Array.from(
      sectionEl.querySelectorAll<HTMLElement>('[data-intro-chrome]')
    );

    // Measure natural Hero DOM positions before any intro transform is applied
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = window.innerHeight;
    const logoRect = logoEl.getBoundingClientRect();
    const wordRect = wordEl.getBoundingClientRect();

    const baseLogoScale = 2.15;
    const maxLogoScale = logoRect.width > 0 ? (vw * 0.4) / logoRect.width : baseLogoScale;
    const logoTargetScale = Math.min(baseLogoScale, maxLogoScale);

    const baseWordScale = vw >= 1024 ? 1.18 : 1.06;
    const maxWordScale = wordRect.width > 0 ? (vw * 0.88) / wordRect.width : baseWordScale;
    const wordTargetScale = Math.min(baseWordScale, maxWordScale);

    const logoHalfH = (logoRect.height * logoTargetScale) / 2;
    const wordHalfH = (wordRect.height * wordTargetScale) / 2;
    const minGap = Math.max(20, vh * 0.035);
    const rawLogoY = vh * 0.36;
    const rawWordY = vh * 0.56;
    const overlap = rawLogoY + logoHalfH + minGap - (rawWordY - wordHalfH);
    const targetLogoY =
      overlap > 0 ? Math.max(logoHalfH + 24, rawLogoY - overlap * 0.65) : rawLogoY;
    const targetWordY = overlap > 0 ? rawWordY + overlap * 0.35 : rawWordY;

    const logoDx = vw / 2 - (logoRect.left + logoRect.width / 2);
    const logoDy = targetLogoY - (logoRect.top + logoRect.height / 2);
    const wordDx = vw / 2 - (wordRect.left + wordRect.width / 2);
    const wordDy = targetWordY - (wordRect.top + wordRect.height / 2);

    const lineWidth = Math.min(
      vw * 0.56,
      Math.max(120, wordRect.width * wordTargetScale * 0.78)
    );
    const descenderClearance = Math.max(24, wordRect.height * wordTargetScale * 0.28);
    const lineTop = targetWordY + wordHalfH + descenderClearance;

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        skipIntro();
      }
    };

    const detachListeners = () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
    };

    const finishIntro = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      detachListeners();
      gsap.set([logoEl, wordEl, ...letterEls, ...chromeEls], {
        clearProps: 'transform,opacity,transformOrigin'
      });
      introProgressRef.current = 1;
      timelineRef.current = null;
      onIntroCompleteRef.current?.();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });

    const ctx = gsap.context(() => {
      // Initial Beat 1 state applied synchronously before first paint (zero flash)
      gsap.set(curtainEl, { yPercent: 0 });
      gsap.set(logoEl, {
        x: logoDx,
        y: logoDy,
        scale: 0.4,
        opacity: 0,
        rotation: -14,
        transformOrigin: 'center center'
      });
      gsap.set(wordEl, {
        x: wordDx,
        y: wordDy,
        scale: wordTargetScale,
        transformOrigin: 'center center'
      });
      gsap.set(letterEls, {
        yPercent: 135,
        rotateZ: 7,
        opacity: 0
      });
      gsap.set(chromeEls, {
        y: 18,
        opacity: 0
      });
      if (accentLineEl) {
        gsap.set(accentLineEl, {
          top: lineTop,
          left: (vw - lineWidth) / 2,
          width: lineWidth,
          scaleX: 0,
          opacity: 1,
          transformOrigin: 'left center'
        });
      }
      if (skipBtnEl) {
        gsap.set(skipBtnEl, { opacity: 1, y: 0 });
      }

      const handheldProxy = { p: 0 };
      const tl = gsap.timeline({ onComplete: finishIntro });
      timelineRef.current = tl;

      // Beat 1 (0.00s - 0.95s): Stage Lock-In
      tl.to(
        logoEl,
        {
          scale: logoTargetScale,
          opacity: 1,
          rotation: 0,
          duration: 0.58,
          ease: 'back.out(1.7)'
        },
        0
      );

      tl.to(
        letterEls,
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: 'power4.out'
        },
        0.22
      );

      if (accentLineEl) {
        tl.to(
          accentLineEl,
          {
            scaleX: 1,
            duration: 0.2,
            ease: 'power3.out'
          },
          0.55
        )
          .set(accentLineEl, { transformOrigin: 'right center' }, 0.75)
          .to(
            accentLineEl,
            {
              scaleX: 0,
              duration: 0.2,
              ease: 'power3.in'
            },
            0.75
          );
      }

      // Beat 2 (0.95s - 1.90s): Blue Reveal + Shared Assets Fly Home
      tl.to(
        curtainEl,
        {
          yPercent: -102,
          duration: 0.9,
          ease: 'expo.inOut'
        },
        0.95
      );

      if (skipBtnEl) {
        tl.to(
          skipBtnEl,
          {
            opacity: 0,
            y: -10,
            pointerEvents: 'none',
            duration: 0.25,
            ease: 'power2.out'
          },
          0.95
        );
      }

      tl.to(
        logoEl,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'expo.inOut'
        },
        1.02
      );

      tl.to(
        wordEl,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'expo.inOut'
        },
        1.05
      );

      // Beat 3 (1.50s - 2.60s): Real 3D Handheld Entrance
      tl.to(
        handheldProxy,
        {
          p: 1,
          duration: 1.1,
          ease: 'power4.out',
          onUpdate: () => {
            introProgressRef.current = handheldProxy.p;
          }
        },
        1.5
      );

      // Beat 4 (2.25s - 3.00s): Editorial Chrome Cascade + Unlock
      tl.to(
        chromeEls,
        {
          y: 0,
          opacity: 1,
          duration: 0.53,
          stagger: 0.055,
          ease: 'power3.out'
        },
        2.25
      );
    }, sectionRef);

    return () => {
      detachListeners();
      timelineRef.current?.kill();
      timelineRef.current = null;
      ctx.revert();
    };
  }, [playIntro, skipIntro]);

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
      onClick={playIntro ? skipIntro : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#2457db] text-white"
    >
      {/* Shared-Asset Intro Stage Curtain (sits above WebGL Canvas z-15, below promoted Logo & H1 z-40) */}
      {playIntro && (
        <>
          <div
            ref={curtainRef}
            onClick={(e) => {
              e.stopPropagation();
              skipIntro();
            }}
            aria-hidden="true"
            className="fixed inset-0 z-30 cursor-pointer bg-[#050608]"
          >
            <div
              ref={accentLineRef}
              className="pointer-events-none absolute h-[2px] rounded-full bg-[#60a5fa] shadow-[0_0_16px_rgba(96,165,250,0.65)]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[#60a5fa]" />
          </div>

          <button
            ref={skipBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              skipIntro();
            }}
            className="fixed bottom-6 right-5 z-50 inline-flex min-h-[40px] items-center rounded-full border border-white/25 bg-[#050608]/80 px-4 py-2 text-xs font-semibold tracking-wide text-white/75 backdrop-blur-sm transition-colors hover:border-white/50 hover:text-white sm:right-8"
          >
            Tap or press Esc to skip
          </button>
        </>
      )}

      {/* Minimal Buttermax-style floating header */}
      <header
        className={`relative mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 ${
          playIntro ? 'pointer-events-none z-40' : 'z-20'
        }`}
      >
        <a
          ref={logoRef}
          href="#top"
          aria-label="Budgy home"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
            playIntro ? '' : 'transition-transform hover:scale-105'
          }`}
        >
          <BudgyLogo size={36} variant="light" />
        </a>

        <div
          data-intro-chrome
          className="hidden items-center gap-2 rounded-full border border-white/60 px-5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white sm:inline-flex"
        >
          <span>Budgy</span>
          <span aria-hidden="true">·</span>
          <span>{APP_VERSION}</span>
        </div>

        <nav data-intro-chrome aria-label="Primary" className="flex items-center gap-2">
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
        <div
          className={`relative flex flex-col items-center text-center lg:items-start lg:text-left ${
            playIntro ? 'pointer-events-none z-40' : 'z-10'
          }`}
        >
          <h1
            ref={wordmarkRef}
            aria-label="Budgy"
            className="select-none text-[22vw] font-black leading-[0.86] tracking-[-0.06em] text-white sm:text-[18vw] lg:text-[12.5vw] xl:text-[11.5vw]"
          >
            {WORDMARK_LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                aria-hidden="true"
                className={`inline-block align-bottom px-[0.08em] -mx-[0.08em] pt-[0.06em] -mt-[0.06em] pb-[0.26em] -mb-[0.26em] ${
                  playIntro ? 'overflow-hidden' : ''
                }`}
              >
                <span data-intro-letter className="inline-block">
                  {char}
                </span>
              </span>
            ))}
          </h1>
          <p
            data-intro-chrome
            className="mt-2 hidden max-w-[360px] text-sm font-semibold leading-relaxed text-white/85 lg:block"
          >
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
              introProgressRef={introProgressRef}
              onInteract={cycleScreen}
            />
          </View>
        </div>
      </div>

      {/* Minimal bottom editorial bar */}
      <div
        className={`relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-8 ${
          playIntro ? 'pointer-events-none' : ''
        }`}
      >
        <div data-intro-chrome className="flex flex-col gap-0.5">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-white">
            100% Offline Android Money Tracker
          </p>
          <p className="text-xs font-medium text-white/85">
            Signed release {APP_VERSION} ({APK_SIZE}) · Zero cloud servers
          </p>
        </div>

        <div
          data-intro-chrome
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Switch 3D handheld screen"
        >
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
