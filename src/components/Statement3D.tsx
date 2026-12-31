import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PerspectiveCamera, View } from '@react-three/drei';
import { StudioRig } from '../three/StudioRig';
import { BudgetDisc3D, PrivacySlate3D, WalletVault3D } from '../three/ShowcaseObjects3D';

gsap.registerPlugin(ScrollTrigger);

export function Statement3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const popRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !popRowRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        popRowRef.current,
        { y: 90, opacity: 0.4 },
        {
          y: -18,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.8
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="What Budgy is"
      className="relative overflow-hidden bg-[#ffd600] pb-6 pt-20 text-[#0a0b0e] sm:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0a0b0e]">
              What Budgy Is
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-3xl font-black uppercase leading-[1.02] tracking-[-0.04em] text-[#0a0b0e] sm:text-5xl lg:text-[4rem]">
              Budgy is an offline Android ledger built on speed, honest balances, and zero cloud dependency.
            </h2>
          </div>
        </div>

        {/* 3 rising 3D physical cutouts overlapping the bottom of the statement */}
        <div
          ref={popRowRef}
          className="mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-6"
          aria-hidden="true"
        >
          <View className="h-36 w-full sm:h-52">
            <PerspectiveCamera makeDefault position={[0, 0, 5.2]} fov={38} />
            <StudioRig accentColor="#2457db" />
            <WalletVault3D scale={0.92} />
          </View>
          <View className="h-36 w-full sm:h-52">
            <PerspectiveCamera makeDefault position={[0, 0, 5.2]} fov={38} />
            <StudioRig accentColor="#7c3aed" />
            <PrivacySlate3D scale={0.9} />
          </View>
          <View className="h-36 w-full sm:h-52">
            <PerspectiveCamera makeDefault position={[0, 0, 5.2]} fov={38} />
            <StudioRig accentColor="#b45309" />
            <BudgetDisc3D scale={0.92} />
          </View>
        </div>
      </div>
    </section>
  );
}
