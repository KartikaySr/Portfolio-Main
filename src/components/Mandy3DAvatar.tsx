import { useEffect, useRef } from 'react';
import { useReducedMotionPref } from '../hooks/useMedia';

export type MandyMood = 'idle' | 'hover' | 'thinking' | 'listening' | 'guiding';
export type MandyVariant = 'auto' | 'river';
export type MandyPersona = 'core' | 'jaipur' | 'gulf';

export const MANDY_PERSONA_STORAGE_KEY = 'kartikay-mandy-persona';

export function readStoredMandyPersona(): MandyPersona {
  try {
    const v = window.localStorage.getItem(MANDY_PERSONA_STORAGE_KEY);
    if (v === 'jaipur' || v === 'gulf' || v === 'core') return v;
    return 'core';
  } catch {
    return 'core';
  }
}

export function setMandyPersona(next: MandyPersona) {
  try {
    window.localStorage.setItem(MANDY_PERSONA_STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('kartikay:mandy-persona', { detail: next }));
  }
}

type ThemePalette = {
  shellTop: string;
  shellMid: string;
  shellDeep: string;
  visorTop: string;
  visorBot: string;
  eye: string;
  eyeGlow: string;
  ring: string;
  cheek: string;
  antenna: string;
  shadow: string;
};

function resolvePalette(variant: MandyVariant, persona: MandyPersona): ThemePalette {
  if (persona === 'jaipur') {
    return {
      shellTop: '#fef3c7',
      shellMid: '#d99b26',
      shellDeep: '#2e1a47',
      visorTop: '#161130',
      visorBot: '#090617',
      eye: '#fcd34d',
      eyeGlow: 'rgba(245, 158, 11, 0.92)',
      ring: 'rgba(251, 191, 36, 0.82)',
      cheek: 'rgba(249, 115, 22, 0.55)',
      antenna: '#34d399',
      shadow: 'rgba(217, 119, 6, 0.36)',
    };
  }
  if (persona === 'gulf') {
    return {
      shellTop: '#ffffff',
      shellMid: '#e9e1cf',
      shellDeep: '#7d6230',
      visorTop: '#0b1c17',
      visorBot: '#050d0a',
      eye: '#6ee7b7',
      eyeGlow: 'rgba(212, 175, 55, 0.9)',
      ring: 'rgba(226, 180, 88, 0.85)',
      cheek: 'rgba(52, 211, 153, 0.48)',
      antenna: '#f6d57a',
      shadow: 'rgba(212, 175, 55, 0.34)',
    };
  }
  if (variant === 'river') {
    return {
      shellTop: '#e8fbff',
      shellMid: '#38bdf8',
      shellDeep: '#0a3a5c',
      visorTop: '#081828',
      visorBot: '#040c16',
      eye: '#7ef9ff',
      eyeGlow: 'rgba(56, 189, 248, 0.9)',
      ring: 'rgba(56, 189, 248, 0.72)',
      cheek: 'rgba(45, 212, 191, 0.5)',
      antenna: '#2dd4bf',
      shadow: 'rgba(56, 189, 248, 0.35)',
    };
  }
  const cls = typeof document !== 'undefined' ? document.documentElement.classList : null;
  if (cls?.contains('theme-pikachu')) {
    return {
      shellTop: '#fff7ad',
      shellMid: '#ffd60a',
      shellDeep: '#9c6800',
      visorTop: '#1a1405',
      visorBot: '#090702',
      eye: '#ffea56',
      eyeGlow: 'rgba(255, 214, 10, 0.95)',
      ring: 'rgba(255, 214, 10, 0.8)',
      cheek: 'rgba(239, 68, 68, 0.78)',
      antenna: '#ffea56',
      shadow: 'rgba(255, 214, 10, 0.38)',
    };
  }
  if (cls?.contains('theme-light')) {
    return {
      shellTop: '#ffffff',
      shellMid: '#dcfce7',
      shellDeep: '#166534',
      visorTop: '#0f172a',
      visorBot: '#090d16',
      eye: '#4ade80',
      eyeGlow: 'rgba(22, 163, 74, 0.85)',
      ring: 'rgba(22, 163, 74, 0.65)',
      cheek: 'rgba(244, 114, 182, 0.45)',
      antenna: '#16a34a',
      shadow: 'rgba(15, 23, 42, 0.24)',
    };
  }
  if (cls?.contains('theme-electric')) {
    return {
      shellTop: '#fff1c7',
      shellMid: '#f5bd45',
      shellDeep: '#6c4909',
      visorTop: '#18130a',
      visorBot: '#090703',
      eye: '#ffe09a',
      eyeGlow: 'rgba(245, 189, 69, 0.9)',
      ring: 'rgba(245, 189, 69, 0.75)',
      cheek: 'rgba(251, 146, 60, 0.55)',
      antenna: '#ffe09a',
      shadow: 'rgba(245, 189, 69, 0.34)',
    };
  }
  return {
    shellTop: '#f3ffd8',
    shellMid: '#b9ff4a',
    shellDeep: '#24520b',
    visorTop: '#0c180a',
    visorBot: '#050a04',
    eye: '#d2ff79',
    eyeGlow: 'rgba(185, 255, 74, 0.92)',
    ring: 'rgba(185, 255, 74, 0.72)',
    cheek: 'rgba(244, 143, 133, 0.55)',
    antenna: '#d2ff79',
    shadow: 'rgba(185, 255, 74, 0.34)',
  };
}

/**
 * Interactive floating 3D volumetric avatar for Mandy.
 * Uses real-time 60fps 3D projection, specular ceramic shading, orbiting neural rings,
 * zero-gravity levitation, natural blinking, and pointer-tracking eyes/head pose.
 */
export default function Mandy3DAvatar({
  size = 76,
  mood = 'idle',
  variant = 'auto',
  persona = 'core',
  className = '',
}: {
  size?: number;
  mood?: MandyMood;
  variant?: MandyVariant;
  persona?: MandyPersona;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const moodRef = useRef<MandyMood>(mood);
  const variantRef = useRef<MandyVariant>(variant);
  const personaRef = useRef<MandyPersona>(persona);
  const reduced = useReducedMotionPref();

  moodRef.current = mood;
  variantRef.current = variant;
  personaRef.current = persona;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    const target = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = (e.clientX - cx) / Math.max(220, window.innerWidth * 0.35);
      const dy = (e.clientY - cy) / Math.max(220, window.innerHeight * 0.35);
      target.x = Math.max(-1, Math.min(1, dx));
      target.y = Math.max(-1, Math.min(1, dy));
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let blinkStart = 2.6;
    const t0 = performance.now();

    const draw = (now: number) => {
      const t = reduced ? 0 : (now - t0) / 1000;
      const m = moodRef.current;
      const p = personaRef.current;
      const pal = resolvePalette(variantRef.current, p);

      // Smooth spring toward cursor (or playful glance when thinking)
      const tx = m === 'thinking' ? Math.sin(t * 2.2) * 0.45 : target.x;
      const ty = m === 'thinking' ? -0.35 + Math.cos(t * 1.7) * 0.12 : target.y;
      look.x += (tx - look.x) * 0.12;
      look.y += (ty - look.y) * 0.12;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const s = size / 100;
      ctx.save();
      ctx.scale(s, s);

      const bob = reduced ? 0 : Math.sin(t * (m === 'hover' ? 3.8 : 2.3)) * (m === 'hover' ? 3.4 : 2.4);
      const cx = 50 + look.x * 2.8;
      const cy = 48 + bob + look.y * 2.0;

      // 1. Levitation ground shadow beneath Mandy
      const shScale = 1 - bob * 0.025;
      const shGrad = ctx.createRadialGradient(50, 89, 2, 50, 89, 24 * shScale);
      shGrad.addColorStop(0, pal.shadow);
      shGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(50, 89, 24 * shScale, 6.2 * shScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. Back half of 3D orbiting holographic ring
      const ringSpeed = m === 'thinking' ? 2.8 : m === 'guiding' ? 2.1 : m === 'hover' ? 1.7 : 0.9;
      const ringTilt = 0.24 + look.y * 0.1;
      const drawOrbitalHalf = (front: boolean) => {
        ctx.save();
        ctx.translate(cx, cy + 4);
        ctx.rotate(-0.22 + look.x * 0.14);
        ctx.beginPath();
        const startA = front ? 0 : Math.PI;
        const endA = front ? Math.PI : Math.PI * 2;
        ctx.ellipse(0, 0, 38, 12.5 + ringTilt * 10, 0, startA, endA);
        ctx.strokeStyle = pal.ring;
        ctx.lineWidth = front ? 2.1 : 1.3;
        ctx.shadowColor = pal.eyeGlow;
        ctx.shadowBlur = front ? 8 : 2;
        ctx.stroke();

        // Architectural geometric orbital accents for Jaipur (lotus nodes) & Gulf (mashrabiya diamond nodes)
        if (p === 'jaipur' || p === 'gulf') {
          const nodeCount = 8;
          for (let i = 0; i < nodeCount; i += 1) {
            const na = (t * ringSpeed * 0.45 + (i * Math.PI * 2) / nodeCount) % (Math.PI * 2);
            const nodeFront = Math.sin(na) >= 0;
            if (nodeFront !== front) continue;
            const nx = Math.cos(na) * 38;
            const ny = Math.sin(na) * (12.5 + ringTilt * 10);
            ctx.save();
            ctx.translate(nx, ny);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = p === 'jaipur' ? (i % 2 === 0 ? '#34d399' : '#fde68a') : (i % 2 === 0 ? '#f6d57a' : '#6ee7b7');
            ctx.fillRect(-1.5, -1.5, 3, 3);
            ctx.restore();
          }
        }

        // Orbiting neural spark particle
        const pa = (t * ringSpeed) % (Math.PI * 2);
        const isFront = Math.sin(pa) >= 0;
        if (isFront === front) {
          const px = Math.cos(pa) * 38;
          const py = Math.sin(pa) * (12.5 + ringTilt * 10);
          ctx.beginPath();
          ctx.arc(px, py, front ? 3.1 : 2.1, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowBlur = 10;
          ctx.fill();
        }
        ctx.restore();
      };

      drawOrbitalHalf(false);

      // Listening / voice or guiding pulse aura
      if (m === 'listening' || m === 'guiding') {
        const pulse = (t * (m === 'guiding' ? 1.0 : 1.4)) % 1;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 28 + pulse * 18, 0, Math.PI * 2);
        ctx.strokeStyle = pal.ring;
        ctx.globalAlpha = (1 - pulse) * (m === 'guiding' ? 0.55 : 0.72);
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Floating 3D mini torso pod beneath head
      const bodyX = cx - look.x * 1.2;
      const bodyY = cy + 24.5;
      const bodyGrad = ctx.createRadialGradient(bodyX - 5, bodyY - 5, 2, bodyX, bodyY, 15);
      bodyGrad.addColorStop(0, pal.shellTop);
      bodyGrad.addColorStop(0.55, pal.shellMid);
      bodyGrad.addColorStop(1, pal.shellDeep);
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(bodyX, bodyY, 13.5, 9.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glowing chest AI core chevron
      ctx.save();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = pal.eyeGlow;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(bodyX - 4.2, bodyY - 1.2);
      ctx.lineTo(bodyX, bodyY + 2.6);
      ctx.lineTo(bodyX + 4.2, bodyY - 1.2);
      ctx.stroke();
      ctx.restore();

      // 4. Twin springy 3D antennae
      const antSway = reduced ? 0 : Math.sin(t * 3.1) * 1.8;
      const drawAntenna = (side: -1 | 1) => {
        const bx = cx + side * 12 + look.x * 2;
        const by = cy - 22;
        const tipX = cx + side * (17 + antSway * side * 0.4) + look.x * 4.2;
        const tipY = cy - 34 + Math.cos(t * 3.1 + side) * 1.1;
        ctx.strokeStyle = pal.shellDeep;
        ctx.lineWidth = 2.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + side * 2, by - 7, tipX, tipY);
        ctx.stroke();

        ctx.save();
        const tipGrad = ctx.createRadialGradient(tipX - 1.2, tipY - 1.2, 0.5, tipX, tipY, 4.5);
        tipGrad.addColorStop(0, '#ffffff');
        tipGrad.addColorStop(0.6, pal.antenna);
        tipGrad.addColorStop(1, pal.shellDeep);
        ctx.fillStyle = tipGrad;
        ctx.shadowColor = pal.eyeGlow;
        ctx.shadowBlur = m === 'hover' || m === 'thinking' ? 12 : 6;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawAntenna(-1);
      drawAntenna(1);

      // 5. 3D Ear Pods (depth shifted by yaw look.x)
      for (const side of [-1, 1] as const) {
        const ex = cx + side * 27.5 - look.x * (side > 0 ? 1.8 : -1.8);
        const ey = cy + 1 + look.y * 1.5;
        const earScaleX = Math.max(0.55, 1 - side * look.x * 0.25);
        const earGrad = ctx.createRadialGradient(ex - 2, ey - 3, 1, ex, ey, 9);
        earGrad.addColorStop(0, pal.shellTop);
        earGrad.addColorStop(0.55, pal.shellMid);
        earGrad.addColorStop(1, pal.shellDeep);
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 5.8 * earScaleX, 8.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Volumetric 3D Head Shell (glossy ceramic sphere)
      const headGrad = ctx.createRadialGradient(
        cx - 10 - look.x * 4,
        cy - 12 - look.y * 4,
        3,
        cx,
        cy,
        30,
      );
      headGrad.addColorStop(0, pal.shellTop);
      headGrad.addColorStop(0.45, pal.shellMid);
      headGrad.addColorStop(0.86, pal.shellDeep);
      headGrad.addColorStop(1, '#091009');

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.roundRect(cx - 26.5, cy - 23.5, 53, 46, 22);
      ctx.fill();
      ctx.restore();

      // Top ceramic specular crescent highlight
      ctx.save();
      const specGrad = ctx.createLinearGradient(cx, cy - 23, cx, cy - 8);
      specGrad.addColorStop(0, 'rgba(255,255,255,0.68)');
      specGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.ellipse(cx - 3 - look.x * 2, cy - 16.5, 16, 5.2, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Subtle luxury architectural crest finishes for Jaipur & Gulf personas
      if (p === 'jaipur') {
        // Faceted sandstone-gold geometric crest ribbon & lotus diamond jewel
        ctx.save();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2.2;
        ctx.shadowColor = 'rgba(245, 158, 11, 0.7)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(cx, cy - 21.5, 16.5, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.translate(cx + look.x * 2.2, cy - 26.5);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#34d399';
        ctx.fillRect(-2.6, -2.6, 5.2, 5.2);
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 1;
        ctx.strokeRect(-2.6, -2.6, 5.2, 5.2);
        ctx.restore();
      } else if (p === 'gulf') {
        // Minimalist sculpted obsidian-and-gold double orbital crown ring
        ctx.save();
        ctx.translate(cx + look.x * 1.6, cy - 22.8);
        ctx.strokeStyle = '#141414';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 19.5, 4.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#f6d57a';
        ctx.lineWidth = 1.25;
        ctx.shadowColor = 'rgba(212, 175, 55, 0.75)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.ellipse(0, -1.1, 19.5, 4.0, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 7. Curved Dark Glass Visor (shifts in 3D with look.x / look.y!)
      const vx = cx + look.x * 5.2;
      const vy = cy + 0.5 + look.y * 3.4;
      const visorGrad = ctx.createLinearGradient(vx, vy - 15, vx, vy + 16);
      visorGrad.addColorStop(0, pal.visorTop);
      visorGrad.addColorStop(1, pal.visorBot);

      ctx.save();
      ctx.fillStyle = visorGrad;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(vx - 20.5, vy - 14.5, 41, 29, 13.5);
      ctx.fill();
      ctx.stroke();

      // Visor glass reflection sweep
      ctx.beginPath();
      ctx.roundRect(vx - 18, vy - 12.5, 36, 9, 6);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();

      // 8. Luminous Expressive Eyes + Natural Blink
      let blink = 1;
      if (!reduced) {
        if (t > blinkStart + 0.16) blinkStart = t + 2.8 + (Math.sin(t * 7.3) * 0.5 + 0.5) * 2.6;
        if (t >= blinkStart && t <= blinkStart + 0.16) {
          const p = (t - blinkStart) / 0.16;
          blink = Math.max(0.12, Math.abs(1 - p * 2));
        }
      }

      const exOff = look.x * 3.1;
      const eyOff = look.y * 2.2;
      for (const side of [-1, 1] as const) {
        const ex = vx + side * 8.4 + exOff;
        const ey = vy - 1.2 + eyOff;
        ctx.save();
        ctx.fillStyle = pal.eye;
        ctx.shadowColor = pal.eyeGlow;
        ctx.shadowBlur = m === 'hover' ? 12 : 8;

        if (m === 'hover') {
          // Happy curved glowing eyes on hover
          ctx.strokeStyle = pal.eye;
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ex, ey + 1.5, 4.4, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.ellipse(ex, ey, 3.8, 5.4 * blink, 0, 0, Math.PI * 2);
          ctx.fill();
          if (blink > 0.45) {
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(ex + 1.1, ey - 1.8, 1.35, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Subtle optical brow accent in Jaipur mode
      if (p === 'jaipur') {
        ctx.save();
        ctx.translate(vx + exOff * 0.5, vy - 8.6 + eyOff * 0.4);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#fbbf24';
        ctx.shadowColor = 'rgba(251, 191, 36, 0.9)';
        ctx.shadowBlur = 5;
        ctx.fillRect(-1.5, -1.5, 3, 3);
        ctx.restore();
      }

      // Rosy / electric cheek sparks
      ctx.fillStyle = pal.cheek;
      ctx.beginPath();
      ctx.ellipse(vx - 13.5 + exOff * 0.5, vy + 5.6 + eyOff * 0.5, 3.2, 1.8, 0, 0, Math.PI * 2);
      ctx.ellipse(vx + 13.5 + exOff * 0.5, vy + 5.6 + eyOff * 0.5, 3.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle animated smile
      ctx.strokeStyle = pal.eye;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (m === 'thinking') {
        ctx.arc(vx + exOff * 0.6, vy + 7.2 + eyOff * 0.5, 2.2, 0, Math.PI * 2);
      } else {
        ctx.moveTo(vx - 3.6 + exOff * 0.6, vy + 6.4 + eyOff * 0.5);
        ctx.quadraticCurveTo(vx + exOff * 0.6, vy + (m === 'hover' ? 10.2 : 9.0) + eyOff * 0.5, vx + 3.6 + exOff * 0.6, vy + 6.4 + eyOff * 0.5);
      }
      ctx.stroke();
      ctx.restore();

      // 9. Front half of 3D orbiting ring (occludes body naturally for true 3D depth!)
      drawOrbitalHalf(true);

      ctx.restore();

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [size, reduced]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size, display: 'block' }}
    />
  );
}
