import { useEffect, useRef, useState } from 'react';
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

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const wipeTimersRef = useRef<number[]>([]);
  const [activeFeature, setActiveFeature] = useState<FeatureModule | null>(null);
  const [wipeColor, setWipeColor] = useState('#2457db');
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    return () => {
      wipeTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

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

  // Pause Lenis while full-screen detail view is open so modal scrolls independently
  useEffect(() => {
    if (activeFeature) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [activeFeature]);

  const openFeatureWithZigzag = (mod: FeatureModule) => {
    if (wiping) return;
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
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#ffd600] text-[#0a0b0e]">
      <main>
        <HeroWebGL />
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
          dpr={[1, 2]}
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
            onClose={() => setActiveFeature(null)}
            onNavigate={(next) => setActiveFeature(next)}
          />
        )}
      </AnimatePresence>

      <ZigzagTransition active={wiping} accentColor={wipeColor} />
    </div>
  );
}
