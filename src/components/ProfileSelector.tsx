import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile, viewerProfiles, type ProfileId } from '../data/portfolio';
import { EASE } from './fx';

export function ProfileAvatar({ id, size = 'lg' }: { id: ProfileId; size?: 'sm' | 'lg' }) {
  const p = viewerProfiles.find((v) => v.id === id)!;
  const box = size === 'lg' ? 'h-24 w-24 sm:h-32 sm:w-32 md:h-36 md:w-36 rounded-xl' : 'h-8 w-8 rounded-md';
  if (id === 'portfolio') {
    return (
      <span className={`relative block overflow-hidden ${box}`} style={{ background: 'radial-gradient(circle at 50% 30%, #355a12, #080a08)' }}>
        <img src={profile.portrait.src} alt="" className="absolute inset-x-0 bottom-0 mx-auto h-[115%] w-auto max-w-none object-contain object-bottom" />
      </span>
    );
  }
  const glyph = { recruiter: '∿', engineer: 'S', projects: '✦' }[id];
  return (
    <span
      className={`relative flex items-center justify-center overflow-hidden font-display text-bone ${box}`}
      style={{ background: `linear-gradient(145deg, ${p.color}, #0b0b10 120%)` }}
    >
      <span className={size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-sm'}>{glyph}</span>
    </span>
  );
}

export default function ProfileSelector({
  onPick,
  onSwarm,
  onRiver,
}: {
  onPick: (id: ProfileId) => void;
  onSwarm: () => void;
  onRiver: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onPick('portfolio');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPick]);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-y-auto bg-ink px-4 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)' }}
      transition={{ duration: 0.7, ease: EASE }}
      role="dialog"
      aria-label="Choose a portfolio view"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,var(--accent-glow),transparent_70%)]" />
      <motion.h2
        className="relative mb-10 text-center font-sans text-3xl font-medium tracking-tight text-bone sm:text-5xl"
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        Choose your view
      </motion.h2>
      <motion.ul
        className="relative flex flex-wrap items-start justify-center gap-7 sm:gap-10"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.09, delayChildren: 0.2 }}
      >
        {/* 1. Full Portfolio */}
        <motion.li variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>
          <button
            type="button"
            onClick={() => onPick('portfolio')}
            data-cursor="play"
            className="group flex flex-col items-center gap-3 text-center"
          >
            <span className="relative rounded-xl ring-2 ring-transparent transition duration-300 group-hover:scale-105 group-hover:ring-bone group-focus-visible:ring-bone">
              <ProfileAvatar id="portfolio" />
              <span className="absolute -right-2 -top-2 rounded-full bg-accent px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] text-ink">
                START
              </span>
            </span>
            <span className="font-sans text-sm font-medium text-mist transition group-hover:text-bone sm:text-base">
              Full Portfolio
            </span>
            <span className="max-w-[10.5rem] text-[11px] leading-snug text-smoke">
              6 interactive sandboxes, 4 themes &amp; floating 3D Mandy
            </span>
          </button>
        </motion.li>

        {/* 2. Swarm Mode */}
        <motion.li variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>
          <button
            type="button"
            onClick={onSwarm}
            data-cursor="play"
            className="group flex flex-col items-center gap-3 text-center"
          >
            <span className="relative rounded-xl ring-2 ring-transparent transition duration-300 group-hover:scale-105 group-hover:ring-bone group-focus-visible:ring-bone">
              <ProfileAvatar id="engineer" />
            </span>
            <span className="font-sans text-sm font-medium text-mist transition group-hover:text-bone sm:text-base">
              Swarm Mode
            </span>
            <span className="max-w-[10.5rem] text-[11px] leading-snug text-smoke">
              36 AI cursor agents rebuilding the live site across themes
            </span>
          </button>
        </motion.li>

        {/* 3. River View */}
        <motion.li variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>
          <button
            type="button"
            onClick={onRiver}
            onMouseEnter={() => {
              import('./StoryProMode').catch(() => {});
            }}
            onFocus={() => {
              import('./StoryProMode').catch(() => {});
            }}
            data-cursor="play"
            className="group flex flex-col items-center gap-3 text-center"
          >
            <span className="relative rounded-xl ring-2 ring-transparent transition duration-300 group-hover:scale-105 group-hover:ring-bone group-focus-visible:ring-bone">
              <span
                className="relative block h-24 w-24 overflow-hidden rounded-xl sm:h-32 sm:w-32 md:h-36 md:w-36"
                style={{
                  background: 'radial-gradient(circle at 50% 26%, #3c8dff 0%, #0e4a68 52%, #060911 100%)',
                }}
              >
                <img
                  src={profile.portrait.src}
                  alt={profile.portrait.alt}
                  className="absolute inset-x-0 bottom-0 mx-auto h-[115%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#071626]/90 via-[#0e4a68]/30 to-transparent"
                />
              </span>
              <span className="absolute -right-2 -top-2 rounded-full bg-[#53e1d1] px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] text-ink">
                3D
              </span>
            </span>
            <span className="font-sans text-sm font-medium text-mist transition group-hover:text-bone sm:text-base">
              River View
            </span>
            <span className="max-w-[11rem] text-[11px] leading-snug text-smoke">
              13 WebGL2 worlds, live photo stories, PPT, Video &amp; Cursor
            </span>
          </button>
        </motion.li>
      </motion.ul>
      <p className="relative mt-12 max-w-md text-center text-xs leading-relaxed text-smoke">
        Each mode explores the same verified engineering work through a distinct lens.
      </p>
    </motion.div>
  );
}
