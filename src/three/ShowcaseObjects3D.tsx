import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';

interface ObjectProps {
  hovered?: boolean;
  scrollRotation?: React.MutableRefObject<number>;
  scale?: number;
}

function useInteractiveSpin(
  ref: React.RefObject<THREE.Group | null>,
  hovered: boolean,
  speed: number,
  baseScale: number,
  scrollRotation?: React.MutableRefObject<number>
) {
  const viewport = useThree((s) => s.viewport);
  // Fit 2.6-unit rotating bounding diameter cleanly inside narrow mobile <View> portals
  const fitScale = Math.min(baseScale, (viewport.width * 0.76) / 2.65, (viewport.height * 0.78) / 2.65);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const extra = scrollRotation ? scrollRotation.current * Math.PI * 1.4 : 0;
    const targetY = t * speed + (hovered ? 0.65 : 0) + extra;
    const targetX = Math.sin(t * 0.8) * 0.16 + (hovered ? -0.18 : 0) + (scrollRotation ? scrollRotation.current * 0.7 : 0);
    const targetS = fitScale * (hovered ? 1.08 : 1.0);

    const k = 1 - Math.exp(-6 * delta);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.scale.setScalar(g.scale.x + (targetS - g.scale.x) * k);
  });
}

/** 01: Sculpted 3D Metallic Multi-Wallet Card Vault */
export function WalletVault3D({ hovered = false, scrollRotation, scale = 1 }: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  useInteractiveSpin(ref, hovered, 0.35, scale, scrollRotation);

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.35}>
      <group ref={ref}>
        {/* Main glossy pearl-ice wallet shell for crisp contrast on cobalt background */}
        <RoundedBox args={[2.2, 1.5, 0.42]} radius={0.22} smoothness={5}>
          <meshPhysicalMaterial color="#eef4ff" metalness={0.45} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} />
        </RoundedBox>
        {/* Inner fanning credit/wallet cards */}
        <RoundedBox args={[1.85, 1.15, 0.08]} radius={0.1} position={[0, 0.42, -0.08]} rotation={[0, 0, 0.12]}>
          <meshStandardMaterial color="#60a5fa" metalness={0.7} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[1.85, 1.15, 0.08]} radius={0.1} position={[0.08, 0.56, -0.18]} rotation={[0, 0, -0.09]}>
          <meshStandardMaterial color="#22c55e" metalness={0.5} roughness={0.24} />
        </RoundedBox>
        {/* Chrome magnetic clasp pill */}
        <RoundedBox args={[0.74, 0.36, 0.48]} radius={0.16} smoothness={4} position={[0.88, 0, 0.02]}>
          <meshStandardMaterial color="#e5e9f2" metalness={0.95} roughness={0.14} />
        </RoundedBox>
        <mesh position={[0.68, 0, 0.27]}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial color="#111318" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

/** 02: Translucent Mechanical 3D Numpad Block */
export function KeypadBlock3D({ hovered = false, scrollRotation, scale = 1 }: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  useInteractiveSpin(ref, hovered, 0.3, scale, scrollRotation);

  const keyColors = ['#2457db', '#ffffff', '#ffffff', '#ffffff', '#60a5fa', '#ffffff', '#ffffff', '#ffffff', '#dc2626'];
  return (
    <Float speed={2.2} rotationIntensity={0.22} floatIntensity={0.3}>
      <group ref={ref}>
        <RoundedBox args={[2.1, 2.25, 0.44]} radius={0.2} smoothness={4}>
          <meshPhysicalMaterial
            color="#e9effc"
            opacity={0.36}
            transparent
            depthWrite={false}
            roughness={0.15}
            metalness={0.1}
            clearcoat={1}
          />
        </RoundedBox>
        <RoundedBox args={[1.86, 2.0, 0.22]} radius={0.14} position={[0, 0, -0.02]}>
          <meshStandardMaterial color="#14161b" metalness={0.7} roughness={0.28} />
        </RoundedBox>
        {keyColors.map((col, i) => {
          const r = Math.floor(i / 3);
          const c = i % 3;
          return (
            <RoundedBox
              key={i}
              args={[0.46, 0.46, 0.18]}
              radius={0.08}
              smoothness={3}
              position={[(c - 1) * 0.56, (1 - r) * 0.56, 0.24]}
            >
              <meshStandardMaterial color={col} metalness={0.25} roughness={0.25} />
            </RoundedBox>
          );
        })}
      </group>
    </Float>
  );
}

/** 03: Spinning Brushed-Gold & Cobalt Budget Disc inside Acrylic Frame (Buttermax Spotify-disc homage) */
export function BudgetDisc3D({ hovered = false, scrollRotation, scale = 1 }: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  const discRef = useRef<THREE.Group>(null);
  useInteractiveSpin(ref, hovered, 0.22, scale, scrollRotation);

  useFrame((_, delta) => {
    if (discRef.current) {
      discRef.current.rotation.z -= delta * (hovered ? 2.4 : 0.9);
    }
  });

  return (
    <Float speed={1.9} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={ref}>
        {/* Outer translucent display frame — thick enough to enclose disc + torus cleanly */}
        <RoundedBox args={[2.2, 2.2, 0.5]} radius={0.2} smoothness={4}>
          <meshPhysicalMaterial
            color="#93c5fd"
            opacity={0.36}
            transparent
            depthWrite={false}
            roughness={0.16}
            metalness={0.1}
            clearcoat={1}
          />
        </RoundedBox>
        {/* Spinning metallic gold disc + cobalt budget ring fully enclosed inside frame */}
        <group ref={discRef} position={[0, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.82, 0.82, 0.06, 48]} />
            <meshStandardMaterial color="#f5b82e" metalness={0.94} roughness={0.15} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <torusGeometry args={[0.6, 0.075, 20, 48, Math.PI * 1.45]} />
            <meshStandardMaterial color="#2457db" metalness={0.45} roughness={0.2} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]}>
            <cylinderGeometry args={[0.24, 0.24, 0.1, 24]} />
            <meshStandardMaterial color="#111318" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/** 04: Modular Recurring Cassette & Chrome Gear Dial */
export function RecurringPod3D({ hovered = false, scrollRotation, scale = 1 }: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  useInteractiveSpin(ref, hovered, 0.32, scale, scrollRotation);

  useFrame((_, delta) => {
    if (ringRef.current) ringRef.current.rotation.z += delta * (hovered ? 2.6 : 1.0);
  });

  return (
    <Float speed={2.1} rotationIntensity={0.25} floatIntensity={0.32}>
      <group ref={ref}>
        <RoundedBox args={[1.65, 2.3, 0.56]} radius={0.24} smoothness={5}>
          <meshPhysicalMaterial color="#7c3aed" metalness={0.38} roughness={0.2} clearcoat={1} />
        </RoundedBox>
        <RoundedBox args={[1.28, 0.88, 0.14]} radius={0.12} position={[0, 0.52, 0.27]}>
          <meshStandardMaterial color="#111318" metalness={0.5} roughness={0.25} />
        </RoundedBox>
        <mesh ref={ringRef} position={[0, 0.52, 0.36]}>
          <torusGeometry args={[0.28, 0.075, 16, 36]} />
          <meshStandardMaterial color="#60a5fa" metalness={0.85} roughness={0.18} />
        </mesh>
        <mesh position={[-0.36, -0.56, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.24, 0.14, 24]} />
          <meshStandardMaterial color="#e5e9f2" metalness={0.94} roughness={0.16} />
        </mesh>
        <mesh position={[0.36, -0.56, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.24, 0.14, 24]} />
          <meshStandardMaterial color="#e5e9f2" metalness={0.94} roughness={0.16} />
        </mesh>
      </group>
    </Float>
  );
}

/** 05: Retro-Futuristic Silver Analytics Monitor with 3D Bar Graph */
export function AnalyticsMonitor3D({ hovered = false, scrollRotation, scale = 1 }: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  useInteractiveSpin(ref, hovered, 0.28, scale, scrollRotation);

  const bars = [
    { h: 0.45, c: '#2457db', x: -0.52 },
    { h: 0.82, c: '#60a5fa', x: -0.18 },
    { h: 0.62, c: '#22c55e', x: 0.18 },
    { h: 0.98, c: '#f05252', x: 0.52 }
  ];

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={ref}>
        <RoundedBox args={[2.25, 1.85, 0.9]} radius={0.2} smoothness={4}>
          <meshStandardMaterial color="#d8dee9" metalness={0.65} roughness={0.24} />
        </RoundedBox>
        <RoundedBox args={[1.86, 1.38, 0.12]} radius={0.12} position={[0, 0.08, 0.44]}>
          <meshStandardMaterial color="#0a0b0e" metalness={0.4} roughness={0.25} />
        </RoundedBox>
        {bars.map((b, i) => (
          <RoundedBox key={i} args={[0.24, b.h, 0.14]} radius={0.05} position={[b.x, -0.45 + b.h / 2, 0.52]}>
            <meshStandardMaterial color={b.c} emissive={b.c} emissiveIntensity={0.35} roughness={0.2} />
          </RoundedBox>
        ))}
        {/* Monitor stand */}
        <RoundedBox args={[0.9, 0.18, 0.62]} radius={0.06} position={[0, -1.06, 0]}>
          <meshStandardMaterial color="#9aa4b8" metalness={0.85} roughness={0.22} />
        </RoundedBox>
      </group>
    </Float>
  );
}

/** 06: Glossy Gold-Framed Cobalt Offline Privacy Slate with Floating Chrome Sphere (Buttermax Dreamkeys homage) */
export function PrivacySlate3D({ hovered = false, scrollRotation, scale = 1 }: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  useInteractiveSpin(ref, hovered, 0.3, scale, scrollRotation);

  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.2) * 0.12;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.24} floatIntensity={0.32}>
      <group ref={ref}>
        {/* Brushed gold armored bezel */}
        <RoundedBox args={[2.35, 1.8, 0.3]} radius={0.2} smoothness={5}>
          <meshStandardMaterial color="#eab308" metalness={0.92} roughness={0.18} />
        </RoundedBox>
        {/* Glossy deep cobalt glass slate (strictly inside gold bezel, no z-fighting) */}
        <RoundedBox args={[2.04, 1.48, 0.22]} radius={0.14} smoothness={4} position={[0, 0, 0.05]}>
          <meshPhysicalMaterial
            color="#1e40af"
            emissive="#2457db"
            emissiveIntensity={0.35}
            metalness={0.2}
            roughness={0.1}
            clearcoat={1}
          />
        </RoundedBox>
        {/* Floating liquid-chrome privacy sphere cleanly hovering in front of slate (zero clipping) */}
        <mesh ref={orbRef} position={[0, 0, 0.54]}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshStandardMaterial color="#e8eefc" metalness={0.96} roughness={0.08} />
        </mesh>
      </group>
    </Float>
  );
}

/** Footer 3D Emblem: Chrome Torus Knot + Floating Golden Sphere */
export function FooterEmblem3D() {
  const ref = useRef<THREE.Group>(null);
  const viewport = useThree((s) => s.viewport);
  const fit = Math.min(1, (viewport.width * 0.78) / 2.6, (viewport.height * 0.78) / 2.4);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.7;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.25;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.3} floatIntensity={0.25}>
      <group ref={ref} scale={fit}>
        <mesh>
          <torusKnotGeometry args={[0.72, 0.24, 128, 24]} />
          <meshStandardMaterial color="#e5e9f2" metalness={0.98} roughness={0.08} />
        </mesh>
        <mesh position={[0.92, -0.32, 0.35]}>
          <sphereGeometry args={[0.32, 28, 28]} />
          <meshStandardMaterial color="#60a5fa" metalness={0.55} roughness={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

export function FeatureObjectById({
  id,
  hovered,
  scrollRotation,
  scale = 1
}: {
  id: string;
  hovered?: boolean;
  scrollRotation?: React.MutableRefObject<number>;
  scale?: number;
}) {
  switch (id) {
    case 'multi-wallet':
      return <WalletVault3D hovered={hovered} scrollRotation={scrollRotation} scale={scale} />;
    case 'quick-entry':
      return <KeypadBlock3D hovered={hovered} scrollRotation={scrollRotation} scale={scale} />;
    case 'budgets-rollover':
      return <BudgetDisc3D hovered={hovered} scrollRotation={scrollRotation} scale={scale} />;
    case 'recurring-subs':
      return <RecurringPod3D hovered={hovered} scrollRotation={scrollRotation} scale={scale} />;
    case 'analytics-history':
      return <AnalyticsMonitor3D hovered={hovered} scrollRotation={scrollRotation} scale={scale} />;
    default:
      return <PrivacySlate3D hovered={hovered} scrollRotation={scrollRotation} scale={scale} />;
  }
}
