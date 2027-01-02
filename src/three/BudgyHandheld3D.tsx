import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

interface BudgyHandheld3DProps {
  screenIndex: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  onInteract: () => void;
  introProgressRef?: React.MutableRefObject<number>;
}

function drawBudgyScreen(
  ctx: CanvasRenderingContext2D,
  screenIndex: number,
  t: number,
  intro = 1
) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const boot = THREE.MathUtils.clamp((intro - 0.25) / 0.6, 0, 1);

  if (boot <= 0) {
    // Powered-off obsidian OLED panel before boot sweep begins
    ctx.fillStyle = '#06080d';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  // Base OLED screen background
  ctx.fillStyle = '#090b10';
  ctx.fillRect(0, 0, w, h);

  // Subtle shifting ambient gradient inside OLED display
  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (screenIndex === 0) {
    grad.addColorStop(0, '#12265c');
    grad.addColorStop(0.55, '#0c1220');
    grad.addColorStop(1, '#08090d');
  } else if (screenIndex === 1) {
    grad.addColorStop(0, '#0f2d1e');
    grad.addColorStop(0.6, '#0a1210');
    grad.addColorStop(1, '#08090d');
  } else {
    grad.addColorStop(0, '#2a1a4e');
    grad.addColorStop(0.55, '#121024');
    grad.addColorStop(1, '#08090d');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Top status bar
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText('BUDGY v1.4.1', 26, 36);
  ctx.fillStyle = '#60a5fa';
  ctx.fillText('OFFLINE', w - 108, 36);

  if (screenIndex === 0) {
    // Screen 0: Live Balance + Multi-Wallet Bars
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '500 18px Inter, sans-serif';
    ctx.fillText('TOTAL BALANCE', 26, 86);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 44px Inter, sans-serif';
    ctx.fillText('Rp 5.271.000', 26, 138);

    // Animated spending pulse wave
    ctx.strokeStyle = '#4f86ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 26; x <= w - 26; x += 12) {
      const pct = (x - 26) / (w - 52);
      const y = 210 + Math.sin(pct * 7 + t * 2.2) * 18 + Math.cos(pct * 13 - t * 1.4) * 7;
      if (x === 26) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 3 wallet tiles
    const tiles = [
      { label: 'BANK', val: '4,8jt', col: '#2457db' },
      { label: 'WALLET', val: '276rb', col: '#15803d' },
      { label: 'CASH', val: '195rb', col: '#b45309' }
    ];
    tiles.forEach((tile, i) => {
      const tx = 26 + i * 154;
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(tx, 256, 142, 82);
      ctx.fillStyle = tile.col;
      ctx.fillRect(tx, 256, 142, 6);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.font = '600 14px Inter, sans-serif';
      ctx.fillText(tile.label, tx + 14, 286);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 24px Inter, sans-serif';
      ctx.fillText(tile.val, tx + 14, 320);
    });
  } else if (screenIndex === 1) {
    // Screen 1: Quick Entry Expense Keypad
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('QUICK ENTRY · EXPENSE', 26, 82);

    ctx.fillStyle = '#f87171';
    ctx.font = '800 48px Inter, sans-serif';
    ctx.fillText('-Rp 45.000', 26, 142);

    // Category chips
    const chips = ['Food', 'Parking', 'Games', 'Subs'];
    chips.forEach((ch, idx) => {
      const cx = 26 + idx * 114;
      ctx.fillStyle = idx === 0 ? '#2457db' : 'rgba(255,255,255,0.1)';
      ctx.fillRect(cx, 172, 102, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 16px Inter, sans-serif';
      ctx.fillText(ch, cx + 18, 197);
    });

    // Save bar
    ctx.fillStyle = '#60a5fa';
    ctx.fillRect(26, 236, w - 52, 46);
    ctx.fillStyle = '#111318';
    ctx.font = '800 20px Inter, sans-serif';
    ctx.fillText('SAVE EXPENSE', 176, 266);

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '500 15px Inter, sans-serif';
    ctx.fillText('AUTO-HIDES KEYPAD WHEN TYPING NOTE', 26, 320);
  } else {
    // Screen 2: Budget Donut & Forecast
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('MONTHLY BUDGET & FORECAST', 26, 82);

    const cx = 128;
    const cy = 220;
    const r = 74;
    const segs = [
      { a: 0.42, c: '#2457db' },
      { a: 0.28, c: '#60a5fa' },
      { a: 0.18, c: '#22c55e' },
      { a: 0.12, c: '#f05252' }
    ];
    let start = -Math.PI / 2 + Math.sin(t * 0.9) * 0.15;
    segs.forEach((s) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, start, start + s.a * Math.PI * 2 - 0.08);
      ctx.strokeStyle = s.c;
      ctx.lineWidth = 22;
      ctx.stroke();
      start += s.a * Math.PI * 2;
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 28px Inter, sans-serif';
    ctx.fillText('62%', cx - 28, cy + 10);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px Inter, sans-serif';
    ctx.fillText('EOM Forecast', 244, 178);
    ctx.fillStyle = '#4ade80';
    ctx.font = '800 32px Inter, sans-serif';
    ctx.fillText('Rp 3,41jt', 244, 218);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '500 16px Inter, sans-serif';
    ctx.fillText('Burn: Rp 67rb/day', 244, 256);
    ctx.fillText('Rollover active', 244, 282);
  }

  // OLED boot reveal (intro 0.25..0.85): luminance ramp + sky-blue scanline sweep; full crisp brightness by >= 0.85
  if (boot < 1) {
    ctx.save();
    const easeBoot = 1 - Math.pow(1 - boot, 2);
    const scanY = boot * h;

    ctx.fillStyle = `rgba(6, 8, 13, ${(1 - easeBoot) * 0.88})`;
    ctx.fillRect(0, 0, w, h);

    if (scanY < h) {
      ctx.fillStyle = `rgba(6, 8, 13, ${(1 - boot) * 0.72})`;
      ctx.fillRect(0, scanY, w, h - scanY);
    }

    ctx.fillStyle = `rgba(6, 8, 13, ${(1 - boot) * 0.2})`;
    for (let y = 0; y < h; y += 6) {
      ctx.fillRect(0, y, w, 2);
    }

    const beamAlpha = Math.sin(boot * Math.PI) * 0.75;
    if (beamAlpha > 0.01) {
      const beamGrad = ctx.createLinearGradient(0, scanY - 22, 0, scanY + 12);
      beamGrad.addColorStop(0, 'rgba(96, 165, 250, 0)');
      beamGrad.addColorStop(0.65, `rgba(96, 165, 250, ${beamAlpha})`);
      beamGrad.addColorStop(1, 'rgba(96, 165, 250, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, scanY - 22, w, 34);

      ctx.fillStyle = `rgba(191, 219, 254, ${Math.min(1, beamAlpha * 1.25)})`;
      ctx.fillRect(0, scanY - 1, w, 2);
    }
    ctx.restore();
  }
}

export function BudgyHandheld3D({
  screenIndex,
  pointerRef,
  scrollProgressRef,
  onInteract,
  introProgressRef
}: BudgyHandheld3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dialRef = useRef<THREE.Mesh>(null);
  const ledRef = useRef<THREE.MeshStandardMaterial>(null);
  const lastDrawRef = useRef(-1);
  const lastScreenRef = useRef(-1);
  const lastIntroRef = useRef(-1);
  const prevIntroRef = useRef(1);
  const hoveredRef = useRef(false);
  const viewport = useThree((s) => s.viewport);

  // Fit comfortably inside the dedicated View slot with margin for pointer tilt
  const responsiveScale = Math.min(1, (viewport.width * 0.84) / 3.4, (viewport.height * 0.84) / 3.9);

  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 360;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { canvas: c, texture: tex };
  }, []);

  // Synchronously match initial visibility and pose before first paint so the handheld never flashes prior to Beat 3
  useLayoutEffect(() => {
    const group = groupRef.current;
    const intro = THREE.MathUtils.clamp(introProgressRef?.current ?? 1, 0, 1);
    prevIntroRef.current = intro;

    if (group) {
      group.visible = intro > 0.01;
      group.scale.setScalar(THREE.MathUtils.lerp(responsiveScale * 0.48, responsiveScale, intro));
      if (intro < 0.99) {
        const inv = 1 - intro;
        group.position.y = inv * -4.2;
        group.rotation.y = inv * (-Math.PI * 1.15);
        group.rotation.x = inv * 0.45;
      }
    }

    if (ledRef.current) {
      ledRef.current.emissiveIntensity = 1.4 * THREE.MathUtils.smoothstep(intro, 0.2, 0.85);
    }
  }, [introProgressRef, responsiveScale]);

  useEffect(() => {
    lastDrawRef.current = -1;
    lastScreenRef.current = -1;
    lastIntroRef.current = -1;
    return () => {
      hoveredRef.current = false;
      document.body.style.cursor = 'auto';
      texture.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const intro = THREE.MathUtils.clamp(introProgressRef?.current ?? 1, 0, 1);
    const inv = 1 - intro;

    if (intro < 0.95 && hoveredRef.current) {
      hoveredRef.current = false;
      document.body.style.cursor = 'auto';
    }

    // Redraw OLED on initial warm-up, tab switch, boot-reveal delta, or ~15fps steady throttle
    const isInitialDraw = lastScreenRef.current === -1;
    const screenChanged = lastScreenRef.current !== screenIndex;
    const introChanged =
      Math.abs(intro - lastIntroRef.current) > 0.02 ||
      (intro >= 0.85 && lastIntroRef.current < 0.85);
    const steadyRefresh = intro > 0.01 && t - lastDrawRef.current >= 0.066;

    if (isInitialDraw || screenChanged || introChanged || steadyRefresh) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        drawBudgyScreen(ctx, screenIndex, t, intro);
        texture.needsUpdate = true;
      }
      lastDrawRef.current = t;
      lastScreenRef.current = screenIndex;
      lastIntroRef.current = intro;
    }

    if (groupRef.current) {
      groupRef.current.visible = intro > 0.01;

      const baseRotY = pointerRef.current.x * 0.55 + Math.sin(t * 0.7) * 0.08;
      const baseRotX =
        -pointerRef.current.y * 0.38 +
        scrollProgressRef.current * 0.55 +
        Math.cos(t * 0.55) * 0.05;
      const baseY = Math.sin(t * 1.1) * 0.08 + scrollProgressRef.current * 0.35;

      const targetRotY = baseRotY + inv * (-Math.PI * 1.15);
      const targetRotX = baseRotX + inv * 0.45;
      const targetY = baseY + inv * -4.2;
      const targetScale = THREE.MathUtils.lerp(responsiveScale * 0.48, responsiveScale, intro);

      // Preserve GSAP's exact timing during intro (or instant skip snap), then hand off to damped motion
      const snappedToEnd = intro >= 0.99 && prevIntroRef.current < 0.95;

      if (intro < 0.99 || snappedToEnd) {
        groupRef.current.rotation.y = targetRotY;
        groupRef.current.rotation.x = targetRotX;
        groupRef.current.position.y = targetY;
        groupRef.current.scale.setScalar(targetScale);
      } else {
        const damp = 1 - Math.exp(-7 * delta);
        groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * damp;
        groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * damp;
        groupRef.current.position.y += (targetY - groupRef.current.position.y) * damp;
        const nextScale =
          groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * damp;
        groupRef.current.scale.setScalar(nextScale);
      }
    }

    prevIntroRef.current = intro;

    if (dialRef.current) {
      dialRef.current.rotation.y = t * 0.65 + screenIndex * 1.4;
    }

    if (ledRef.current) {
      const ledPower = THREE.MathUtils.smoothstep(intro, 0.2, 0.85);
      ledRef.current.emissiveIntensity = (1.4 + Math.sin(t * 3.5) * 0.45) * ledPower;
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        if ((introProgressRef?.current ?? 1) < 0.95) return;
        e.stopPropagation();
        onInteract();
      }}
      onPointerOver={() => {
        if ((introProgressRef?.current ?? 1) < 0.95) return;
        hoveredRef.current = true;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        if (hoveredRef.current) {
          hoveredRef.current = false;
          document.body.style.cursor = 'auto';
        }
      }}
    >
      {/* Translucent frosted polycarbonate outer housing (no heavy transmission pass that clips inside View portals) */}
      <RoundedBox args={[3.15, 3.65, 0.52]} radius={0.28} smoothness={5}>
        <meshPhysicalMaterial
          color="#eef3ff"
          opacity={0.34}
          transparent
          depthWrite={false}
          roughness={0.14}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </RoundedBox>

      {/* Brushed silver anodized internal metal chassis visible through glass shell */}
      <RoundedBox args={[2.86, 3.36, 0.32]} radius={0.2} smoothness={4} position={[0, 0, -0.02]}>
        <meshStandardMaterial color="#cfd6e3" metalness={0.88} roughness={0.22} />
      </RoundedBox>

      {/* Top cobalt metallic accent strip */}
      <RoundedBox args={[1.4, 0.16, 0.42]} radius={0.07} smoothness={3} position={[0, 1.84, 0]}>
        <meshStandardMaterial color="#2457db" metalness={0.65} roughness={0.25} />
      </RoundedBox>

      {/* Recessed OLED screen bezel */}
      <RoundedBox args={[2.56, 1.86, 0.12]} radius={0.14} smoothness={4} position={[0, 0.64, 0.23]}>
        <meshStandardMaterial color="#0c0e14" metalness={0.4} roughness={0.3} />
      </RoundedBox>

      {/* Live OLED Canvas Display */}
      <mesh position={[0, 0.64, 0.295]}>
        <planeGeometry args={[2.36, 1.66]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* Lower mechanical control deck plate */}
      <RoundedBox args={[2.54, 1.24, 0.08]} radius={0.12} smoothness={3} position={[0, -0.98, 0.23]}>
        <meshStandardMaterial color="#dde3ee" metalness={0.72} roughness={0.28} />
      </RoundedBox>

      {/* Left tactile D-pad / mode rocker */}
      <group position={[-0.78, -0.96, 0.31]}>
        <RoundedBox args={[0.66, 0.22, 0.12]} radius={0.04} smoothness={2}>
          <meshStandardMaterial color="#181c24" metalness={0.45} roughness={0.35} />
        </RoundedBox>
        <RoundedBox args={[0.22, 0.66, 0.12]} radius={0.04} smoothness={2}>
          <meshStandardMaterial color="#181c24" metalness={0.45} roughness={0.35} />
        </RoundedBox>
      </group>

      {/* Center metallic rotary encoder dial */}
      <mesh ref={dialRef} position={[0.02, -0.96, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.33, 0.16, 28]} />
        <meshStandardMaterial color="#aeb7c7" metalness={0.94} roughness={0.16} />
      </mesh>
      <mesh position={[0.02, -0.96, 0.41]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.03, 20]} />
        <meshStandardMaterial color="#2457db" metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Right tactile colored action buttons (Cobalt + Sky Blue + Red) */}
      <mesh position={[0.78, -0.76, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.17, 0.12, 24]} />
        <meshStandardMaterial color="#2457db" metalness={0.25} roughness={0.22} />
      </mesh>
      <mesh position={[1.02, -1.06, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.16, 0.12, 24]} />
        <meshStandardMaterial color="#60a5fa" metalness={0.2} roughness={0.24} />
      </mesh>
      <mesh position={[0.62, -1.16, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.13, 0.1, 24]} />
        <meshStandardMaterial color="#dc2626" metalness={0.2} roughness={0.24} />
      </mesh>

      {/* Speaker grille slots + status LED */}
      {[-0.24, -0.08, 0.08, 0.24].map((xOff, i) => (
        <mesh key={i} position={[xOff, -1.46, 0.28]}>
          <boxGeometry args={[0.08, 0.035, 0.03]} />
          <meshStandardMaterial color="#181c24" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[-1.16, 1.44, 0.305]}>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshStandardMaterial ref={ledRef} color="#4ade80" emissive="#22c55e" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}
