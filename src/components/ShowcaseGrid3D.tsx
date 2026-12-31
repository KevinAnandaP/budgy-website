import { useState } from 'react';
import { PerspectiveCamera, View } from '@react-three/drei';
import { ArrowUpRight } from 'lucide-react';
import { FEATURE_MODULES, type FeatureModule } from '../data/budgyContent';
import { getModulePath, isPlainLeftClick } from '../utils/moduleRoute';
import { FeatureObjectById } from '../three/ShowcaseObjects3D';
import { StudioRig } from '../three/StudioRig';

interface ShowcaseGrid3DProps {
  onSelectFeature: (mod: FeatureModule) => void;
}

export function ShowcaseGrid3D({ onSelectFeature }: ShowcaseGrid3DProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="modules"
      aria-label="Interactive 3D feature modules"
      className="relative overflow-hidden bg-[#ffd600] pb-24 pt-12 text-[#0a0b0e] sm:pb-36 sm:pt-16"
    >
      {/* Oversized colorful display typography peeking behind the floating 3D objects (Buttermax signature) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex flex-col justify-around overflow-hidden opacity-20"
      >
        <p className="whitespace-nowrap text-[16vw] font-black uppercase leading-none tracking-[-0.06em] text-[#2457db]">
          WALLETS · KEYPAD · LEDGER
        </p>
        <p className="whitespace-nowrap text-right text-[16vw] font-black uppercase leading-none tracking-[-0.06em] text-[#dc2626]">
          BUDGETS · OCR · OFFLINE
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-8 flex items-end justify-between border-b border-[#0a0b0e]/20 pb-4">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0a0b0e]">
            Selected Modules (06) · Click any 3D object to inspect
          </p>
          <span className="hidden text-xs font-bold text-[#0a0b0e]/75 sm:inline">
            Real-time WebGL · Hover to spin
          </span>
        </div>

        {/* Open 3-column floating 3D object gallery without card boxes */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {FEATURE_MODULES.map((mod) => {
            const isHovered = hoveredId === mod.id;
            return (
              <a
                key={mod.id}
                href={getModulePath(mod.id)}
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    onSelectFeature(mod);
                  }
                }}
                onPointerEnter={() => setHoveredId(mod.id)}
                onPointerLeave={() => setHoveredId((cur) => (cur === mod.id ? null : cur))}
                onFocus={() => setHoveredId(mod.id)}
                onBlur={() => setHoveredId((cur) => (cur === mod.id ? null : cur))}
                className="group flex flex-col items-center text-left focus-visible:rounded-2xl"
              >
                <div className="relative h-64 w-full sm:h-72">
                  <View className="h-full w-full">
                    <PerspectiveCamera makeDefault position={[0, 0, 5.2]} fov={36} />
                    <StudioRig accentColor={mod.accentBg} />
                    <FeatureObjectById id={mod.id} hovered={isHovered} scale={1.08} />
                  </View>
                </div>

                {/* Minimal Buttermax caption directly under floating 3D object */}
                <div className="mt-2 flex w-full max-w-[260px] items-center justify-between border-t border-[#0a0b0e]/25 pt-2.5">
                  <div>
                    <p className="text-sm font-extrabold tracking-[-0.02em] text-[#0a0b0e]">
                      {mod.shortTitle}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0a0b0e]/70">
                      {mod.code} · {mod.accentTag}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0a0b0e]/35 text-[#0a0b0e] transition-colors group-hover:bg-[#0a0b0e] group-hover:text-[#ffd600]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
