import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';

const SPECS = [
  {
    kicker: '01 · River View 3D Engine',
    title: 'Custom WebGL2 Shaders, SDF Type & Procedural WebAudio',
    points: [
      '13 procedural Three.js / WebGL2 worlds connected by 10 custom GLSL shader transitions — including shadow-mapped 3D origami paper creases, fiber-accurate paper tearing, and portal warps.',
      'Signed-distance-field (SDF) glyph rasterization for resolution-independent kinetic typography alongside a zero-sample procedural WebAudio synthesizer.',
      'Bidirectional same-origin postMessage state bridge synchronizing React HUD controls across PPT, continuous Cinema Video (full 13-chapter + 60s Executive Cut), and 1.85× spatial Cursor Orbit modes.',
    ],
  },
  {
    kicker: '02 · Swarm Rebuild Compiler',
    title: 'Live DOM Blueprinting & 36-Agent Reconstruction',
    points: [
      'Snapshots live getComputedStyle geometry, typography, borders, and theme luminance across the rendered React tree into a deterministic layout blueprint.',
      '36 autonomous multiplayer cursor agents reconstruct every rectangle, ruler guide, pen stroke, and text block at 60fps inside an isolated Shadow DOM.',
    ],
  },
  {
    kicker: '03 · Interactive System Workbenches',
    title: 'Deterministic Client-Side Guardrail & Outbox Simulators',
    points: [
      'Zero-latency state machines inside every Case Study allow technical visitors to test AST SQL policy blocks (AetherQ), offline SQLite WAL outbox reconciliation (GridForge-AI), and 0.17% base-rate SHAP attributions (Nexus).',
      '3D CSS perspective origami hinges unfold precision-cropped WebP fieldwork and encounter frames (437 KB combined across all 8 assets).',
    ],
  },
  {
    kicker: '04 · Security & Defense-in-Depth',
    title: 'Strict CSP, Same-Origin Bridges & Prompt-Injection Isolation',
    points: [
      'Edge HTTP hardening via Vercel headers: Content-Security-Policy (no unsafe-eval), HSTS preload, X-Frame-Options SAMEORIGIN, COOP/CORP, and RFC 9116 security.txt.',
      'Server-side rate limiting, Fetch-Metadata same-origin checks, server-pinned assistant knowledge (preventing system-prompt injection), PDF/JPEG magic-byte checks, and zero third-party tracking cookies.',
    ],
  },
];

export default function EngineeringColophon({ onClose }: { onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="How this portfolio is engineered"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="dark-canvas fixed inset-0 z-[155] flex items-center justify-center overflow-y-auto bg-black/82 p-4 backdrop-blur-md"
    >
      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="my-auto max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0d14] p-6 text-[#f4f1ec] shadow-[0_32px_100px_rgba(0,0,0,0.75)] sm:p-8"
      >
        <header className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-accent">
              Case Study 07 · Under the Hood
            </p>
            <h2 className="mt-1 font-display text-3xl tracking-wide text-white sm:text-4xl">
              How This Portfolio Is Engineered
            </h2>
            <p className="mt-1 text-xs text-[#9ba5b7] sm:text-sm">
              Built as a verifiable systems, graphics &amp; security artifact — React 18, TypeScript, Vite, WebGL2 GLSL, Framer Motion &amp; Tailwind CSS.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close system spec"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm text-white transition hover:bg-white/20"
          >
            ✕
          </button>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SPECS.map((sp) => (
            <article key={sp.kicker} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                {sp.kicker}
              </span>
              <h3 className="mt-1 text-sm font-bold text-white">{sp.title}</h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#c6cfde]">
                {sp.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[11px] text-[#8f99ac]">
          <span>60fps Target · Zero Cookies · Local Continuity</span>
          <span>kartikaysrivastava.in</span>
        </footer>
      </motion.section>
    </motion.div>
  );
}
