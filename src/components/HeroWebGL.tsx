import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  const curtainPrimaryRef = useRef<HTMLDivElement>(null);
  const curtainTrailRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);
  const introTagRef = useRef<HTMLParagraphElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const introProgressRef = useRef<number>(playIntro ? 0 : 1);
  const onIntroCompleteRef = useRef(onIntroComplete);
  onIntroCompleteRef.current = onIntroComplete;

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

  useLayoutEffect(() => {
    if (!playIntro) {
      introProgressRef.current = 1;
      return;
    }

    const sectionEl = sectionRef.current;
    const logoEl = logoRef.current;
    const wordEl = wordmarkRef.current;
    const curtainPrimaryEl = curtainPrimaryRef.current;
    const curtainTrailEl = curtainTrailRef.current;
    const glowEl = glowRef.current;
    const accentLineEl = accentLineRef.current;
    const introTagEl = introTagRef.current;

    if (!sectionEl || !logoEl || !wordEl || !curtainPrimaryEl || !curtainTrailEl) {
      introProgressRef.current = 1;
      onIntroCompleteRef.current?.();
      return;
    }

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let fontTimer = 0;
    let ctx: gsap.Context | null = null;

    introProgressRef.current = 0;

    const letterEls = Array.from(
      wordEl.querySelectorAll<HTMLElement>('[data-intro-letter]')
    );
    const chromeEls = Array.from(
      sectionEl.querySelectorAll<HTMLElement>('[data-intro-chrome]')
    );

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });

    // Lock every shared Hero element hidden BEFORE first paint so nothing flashes while fonts & WebGL settle
    gsap.set([curtainPrimaryEl, curtainTrailEl], { yPercent: 0 });
    gsap.set([logoEl, ...letterEls, ...chromeEls], { opacity: 0 });
    if (glowEl) gsap.set(glowEl, { opacity: 0, scale: 0.45 });
    if (accentLineEl) gsap.set(accentLineEl, { opacity: 0, scaleX: 0 });
    if (introTagEl) gsap.set(introTagEl, { opacity: 0, y: 12 });

    const startChoreography = () => {
      if (cancelled) return;

      // Measure real Hero positions AFTER Inter font & layout have settled (zero jump)
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const logoRect = logoEl.getBoundingClientRect();
      const wordRect = wordEl.getBoundingClientRect();

      const baseLogoScale = vw >= 1024 ? 2.3 : 2.05;
      const maxLogoScale = logoRect.width > 0 ? (vw * 0.36) / logoRect.width : baseLogoScale;
      const logoPeakScale = Math.min(baseLogoScale, maxLogoScale);
      const logoHoldScale = logoPeakScale * 0.82;

      const baseWordScale = vw >= 1024 ? 1.18 : 1.05;
      const maxWordScale = wordRect.width > 0 ? (vw * 0.86) / wordRect.width : baseWordScale;
      const wordTargetScale = Math.min(baseWordScale, maxWordScale);

      const logoHalfH = (logoRect.height * logoHoldScale) / 2;
      const wordHalfH = (wordRect.height * wordTargetScale) / 2;
      const minGap = Math.max(24, vh * 0.04);
      const rawLogoY = vh * 0.35;
      const rawWordY = vh * 0.54;
      const overlap = rawLogoY + logoHalfH + minGap - (rawWordY - wordHalfH);
      const targetLogoY =
        overlap > 0 ? Math.max(logoHalfH + 24, rawLogoY - overlap * 0.65) : rawLogoY;
      const targetWordY = overlap > 0 ? rawWordY + overlap * 0.35 : rawWordY;

      const logoCenterX = logoRect.left + logoRect.width / 2;
      const logoCenterY = logoRect.top + logoRect.height / 2;
      const wordCenterX = wordRect.left + wordRect.width / 2;
      const wordCenterY = wordRect.top + wordRect.height / 2;

      const logoDx = vw / 2 - logoCenterX;
      const logoStartDy = vh * 0.46 - logoCenterY;
      const logoHoldDy = targetLogoY - logoCenterY;
      const wordDx = vw / 2 - wordCenterX;
      const wordDy = targetWordY - wordCenterY;

      const lineWidth = Math.min(
        vw * 0.62,
        Math.max(150, wordRect.width * wordTargetScale * 0.84)
      );
      const descenderClearance = Math.max(26, wordRect.height * wordTargetScale * 0.3);
      const lineTop = targetWordY + wordHalfH + descenderClearance;
      const tagTop = lineTop + 18;

      ctx = gsap.context(() => {
        gsap.set(logoEl, {
          x: logoDx,
          y: logoStartDy,
          scale: 0.25,
          opacity: 0,
          rotation: -26,
          transformOrigin: 'center center'
        });
        gsap.set(wordEl, {
          x: wordDx,
          y: wordDy,
          scale: wordTargetScale,
          transformOrigin: 'center center',
          perspective: 600
        });
        gsap.set(letterEls, {
          yPercent: 140,
          rotateX: -70,
          scale: 0.84,
          opacity: 0,
          transformOrigin: '50% 100%'
        });
        gsap.set(chromeEls, {
          y: 20,
          scale: 0.96,
          opacity: 0
        });
        if (accentLineEl) {
          gsap.set(accentLineEl, {
            top: lineTop,
            left: (vw - lineWidth) / 2,
            width: lineWidth,
            scaleX: 0,
            opacity: 1,
            transformOrigin: 'center center'
          });
        }
        if (introTagEl) {
          gsap.set(introTagEl, {
            top: tagTop,
            opacity: 0,
            y: 12,
            letterSpacing: '0.32em'
          });
        }

        const handheldProxy = { p: 0 };
        const tl = gsap.timeline({
          onComplete: () => {
            if (cancelled) return;
            window.removeEventListener('wheel', preventScroll);
            window.removeEventListener('touchmove', preventScroll);
            gsap.set([logoEl, wordEl, ...letterEls, ...chromeEls], {
              clearProps: 'transform,opacity,transformOrigin,perspective'
            });
            introProgressRef.current = 1;
            onIntroCompleteRef.current?.();
          }
        });

        // Beat 1 (0.00s - 1.05s): Kinetic Brand Lock-In on Dark Studio Stage
        if (glowEl) {
          tl.to(
            glowEl,
            {
              scale: 1.12,
              opacity: 0.62,
              duration: 0.72,
              ease: 'power2.out'
            },
            0
          );
        }

        tl.to(
          logoEl,
          {
            scale: logoPeakScale,
            opacity: 1,
            rotation: 0,
            duration: 0.48,
            ease: 'back.out(1.75)'
          },
          0.02
        ).to(
          logoEl,
          {
            y: logoHoldDy,
            scale: logoHoldScale,
            duration: 0.38,
            ease: 'power3.inOut'
          },
          0.38
        );

        if (accentLineEl) {
          tl.to(
            accentLineEl,
            {
              scaleX: 1,
              duration: 0.32,
              ease: 'expo.out'
            },
            0.34
          );
        }

        tl.to(
          letterEls,
          {
            yPercent: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            duration: 0.62,
            stagger: 0.055,
            ease: 'back.out(1.25)'
          },
          0.38
        );

        if (introTagEl) {
          tl.to(
            introTagEl,
            {
              opacity: 0.85,
              y: 0,
              letterSpacing: '0.18em',
              duration: 0.42,
              ease: 'power3.out'
            },
            0.62
          );
        }

        // Beat 2 (1.05s - 1.95s): Two-Band Stepped Cobalt Shutter + Real Assets Glide Home
        if (accentLineEl) {
          tl.to(
            accentLineEl,
            {
              scaleX: 0,
              opacity: 0,
              duration: 0.24,
              ease: 'power3.in'
            },
            0.98
          );
        }
        if (introTagEl) {
          tl.to(
            introTagEl,
            {
              opacity: 0,
              y: -10,
              duration: 0.22,
              ease: 'power2.in'
            },
            0.98
          );
        }
        if (glowEl) {
          tl.to(
            glowEl,
            {
              opacity: 0,
              scale: 1.35,
              duration: 0.4,
              ease: 'power2.in'
            },
            1.02
          );
        }

        tl.to(
          curtainPrimaryEl,
          {
            yPercent: -102,
            duration: 0.84,
            ease: 'expo.inOut'
          },
          1.06
        );

        tl.to(
          curtainTrailEl,
          {
            yPercent: -102,
            duration: 0.84,
            ease: 'expo.inOut'
          },
          1.14
        );

        tl.to(
          logoEl,
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.86,
            ease: 'expo.inOut'
          },
          1.1
        );

        tl.to(
          wordEl,
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.86,
            ease: 'expo.inOut'
          },
          1.12
        );

        // Beat 3 (1.52s - 2.68s): Real 3D Handheld Showcase Flip-In & OLED Boot
        tl.to(
          handheldProxy,
          {
            p: 1,
            duration: 1.16,
            ease: 'power4.out',
            onUpdate: () => {
              introProgressRef.current = handheldProxy.p;
            }
          },
          1.52
        );

        // Beat 4 (2.22s - 3.00s): Editorial Hero Chrome Cascade + Unlock
        tl.to(
          chromeEls,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.56,
            stagger: 0.055,
            ease: 'power3.out'
          },
          2.22
        );
      }, sectionRef);
    };

    // Wait for Inter font + 2 paint frames (max 240ms) behind solid dark curtain to eliminate frame-0 stutter
    let started = false;
    const kickOff = () => {
      if (started || cancelled) return;
      started = true;
      window.clearTimeout(fontTimer);
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(startChoreography);
      });
    };

    fontTimer = window.setTimeout(kickOff, 240);
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(kickOff, kickOff);
    } else {
      kickOff();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fontTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      ctx?.revert();
      gsap.set([logoEl, wordEl, ...letterEls, ...chromeEls], {
        clearProps: 'transform,opacity,transformOrigin,perspective'
      });
    };
  }, [playIntro]);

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
      {/* Two-Band Stepped Intro Shutter (sits above WebGL Canvas z-15, below promoted real Logo & H1 z-40) */}
      {playIntro && (
        <>
          <div
            ref={curtainTrailRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[29] bg-[#1d4ed8]"
          >
            <div className="absolute inset-x-0 bottom-0 h-2 bg-[#60a5fa]" />
          </div>

          <div
            ref={curtainPrimaryRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 overflow-hidden bg-[#050608]"
          >
            <div
              ref={glowRef}
              className="absolute left-1/2 top-1/2 h-[62vw] max-h-[520px] w-[62vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(36,87,219,0.75)_0%,rgba(96,165,250,0.22)_42%,rgba(5,6,8,0)_72%)]"
            />
            <div
              ref={accentLineRef}
              className="absolute h-[2px] rounded-full bg-[#60a5fa] shadow-[0_0_20px_rgba(96,165,250,0.8)]"
            />
            <p
              ref={introTagRef}
              className="absolute inset-x-0 text-center text-[11px] font-bold uppercase text-[#93c5fd]"
            >
              Offline · Zero Cloud · {APP_VERSION}
            </p>
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-[#60a5fa]" />
          </div>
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
