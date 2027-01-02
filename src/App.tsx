import { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroWebGL } from './components/HeroWebGL';
import { VideoBanner } from './components/VideoBanner';
import { Statement3D } from './components/Statement3D';
import { ShowcaseGrid3D } from './components/ShowcaseGrid3D';
import { Detail3DView } from './components/Detail3DView';
import { ZigzagTransition } from './components/ZigzagTransition';
import { Footer3D } from './components/Footer3D';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';
import type { FeatureModule } from './data/budgyContent';
import {
  DEFAULT_PAGE_TITLE,
  getModulePath,
  resolveModuleFromPath
} from './utils/moduleRoute';
import { shouldPlayHeroIntro } from './utils/introGuard';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const wipeTimersRef = useRef<number[]>([]);
  const closingRef = useRef(false);
  const [activeFeature, setActiveFeature] = useState<FeatureModule | null>(() =>
    resolveModuleFromPath(window.location.pathname)
  );
  const [introActive, setIntroActive] = useState<boolean>(() => {
    const pathname = window.location.pathname;
    if (resolveModuleFromPath(pathname) !== null) return false;
    return shouldPlayHeroIntro({
      pathname,
      scrollY: window.scrollY,
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  });
  const [wipeColor, setWipeColor] = useState('#2457db');
  const [wiping, setWiping] = useState(false);

  const effectiveIntroActive = introActive && activeFeature === null;

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
  }, []);

  useEffect(() => {
    // Normalize unknown non-root paths back to '/' while preserving hash anchors
    if (window.location.pathname !== '/' && !resolveModuleFromPath(window.location.pathname)) {
      window.history.replaceState({}, '', `/${window.location.hash}`);
    }

    const onPopState = () => {
      closingRef.current = false;
      wipeTimersRef.current.forEach((id) => window.clearTimeout(id));
      setWiping(false);
      const nextFeature = resolveModuleFromPath(window.location.pathname);
      setActiveFeature(nextFeature);
      if (nextFeature !== null) {
        setIntroActive(false);
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      wipeTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    document.title = activeFeature ? `${activeFeature.title} | Budgy` : DEFAULT_PAGE_TITLE;
  }, [activeFeature]);

  // Butter-smooth inertial scroll synced with GSAP ScrollTrigger (disabled under prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while full-screen detail view is open or the 3s hero intro is active
  useEffect(() => {
    if (Boolean(activeFeature) || effectiveIntroActive) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [activeFeature, effectiveIntroActive]);

  const openFeatureWithZigzag = useCallback(
    (mod: FeatureModule) => {
      if (wiping) return;
      closingRef.current = false;
      const nextPath = getModulePath(mod.id);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ moduleId: mod.id, fromHome: true }, '', nextPath);
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setActiveFeature(mod);
        return;
      }
      wipeTimersRef.current.forEach((id) => window.clearTimeout(id));
      setWipeColor(mod.accentBg);
      setWiping(true);
      const t1 = window.setTimeout(() => setActiveFeature(mod), 280);
      const t2 = window.setTimeout(() => setWiping(false), 760);
      wipeTimersRef.current = [t1, t2];
    },
    [wiping]
  );

  const navigateModule = useCallback((next: FeatureModule) => {
    closingRef.current = false;
    const nextPath = getModulePath(next.id);
    if (window.location.pathname !== nextPath) {
      window.history.replaceState(
        { moduleId: next.id, fromHome: Boolean(window.history.state?.fromHome) },
        '',
        nextPath
      );
    }
    setActiveFeature(next);
  }, []);

  const closeFeature = useCallback(() => {
    if (closingRef.current) return;
    wipeTimersRef.current.forEach((id) => window.clearTimeout(id));
    setWiping(false);

    if (window.history.state?.fromHome && window.location.pathname !== '/') {
      closingRef.current = true;
      window.history.back();
      return;
    }

    if (window.location.pathname !== '/') {
      window.history.replaceState({}, '', '/');
    }
    setActiveFeature(null);
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#2457db] text-white">
      <main>
        <HeroWebGL
          playIntro={effectiveIntroActive}
          onIntroComplete={handleIntroComplete}
        />
        <VideoBanner />
        <Statement3D />
        <ShowcaseGrid3D onSelectFeature={openFeatureWithZigzag} />
      </main>

      <Footer3D />

      {/* Single shared WebGL Canvas — pauses GPU frameloop while full-screen Detail3DView is open */}
      <WebGLErrorBoundary>
        <Canvas
          frameloop={activeFeature ? 'never' : 'always'}
          eventSource={rootRef as React.RefObject<HTMLElement>}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            touchAction: 'pan-y',
            zIndex: 15
          }}
        >
          <View.Port />
        </Canvas>
      </WebGLErrorBoundary>

      <AnimatePresence>
        {activeFeature && (
          <Detail3DView
            module={activeFeature}
            onClose={closeFeature}
            onNavigate={navigateModule}
          />
        )}
      </AnimatePresence>

      <ZigzagTransition active={wiping} accentColor={wipeColor} />
    </div>
  );
}
