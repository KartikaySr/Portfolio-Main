import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { storyFrames, type StoryFrame } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE } from './fx';

export default function StoryFramesReel() {
  const reduced = useReducedMotionPref();
  const [filter, setFilter] = useState<'all' | 'fieldwork' | 'encounter'>('all');
  const [replaySeed, setReplaySeed] = useState(0);
  const [activeFrame, setActiveFrame] = useState<StoryFrame | null>(null);

  const visible = storyFrames.filter((f) => filter === 'all' || f.category === filter);

  useEffect(() => {
    if (!activeFrame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFrame(null);
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const curIdx = storyFrames.findIndex((s) => s.id === activeFrame.id);
        const nextIdx =
          e.key === 'ArrowRight'
            ? (curIdx + 1) % storyFrames.length
            : (curIdx - 1 + storyFrames.length) % storyFrames.length;
        setActiveFrame(storyFrames[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeFrame]);

  return (
    <div className="mt-16">
      <div className="gutter mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-2">
            <span className="h-px w-6 bg-accent-2" />
            Real-World Proof · Origami Story Sheets
          </p>
          <h3 className="font-display text-3xl tracking-wide text-bone sm:text-4xl">
            Fieldwork, Podiums &amp; Builder Encounters
          </h3>
          <p className="mt-1 max-w-xl text-xs leading-relaxed text-mist sm:text-sm">
            Eight documented moments — spanning international logistics operations in Nairobi, national hackathons, clean-energy expos, and conversations with founders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['all', 'All 8 Frames'],
              ['fieldwork', 'Fieldwork & Institutions (4)'],
              ['encounter', 'Inspiration & Encounters (4)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === id
                  ? 'border-accent bg-accent text-ink'
                  : 'border-white/15 text-mist hover:border-accent-2/50 hover:text-bone'
              }`}
            >
              {label}
            </button>
          ))}

          {!reduced && (
            <button
              type="button"
              onClick={() => setReplaySeed((s) => s + 1)}
              title="Replay the 3D paper-unfold animation"
              className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold text-bone transition hover:border-accent-2/50"
            >
              ↺ Unfold Sheets
            </button>
          )}
        </div>
      </div>

      <div
        key={`${filter}-${replaySeed}`}
        className="gutter grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [perspective:1500px]"
      >
        {visible.map((frame, i) => (
          <OrigamiFrameCard
            key={frame.id}
            frame={frame}
            index={i}
            reduced={reduced}
            onOpen={() => setActiveFrame(frame)}
          />
        ))}
      </div>

      {/* Full-Frame Storyboard Lightbox */}
      <AnimatePresence>
        {activeFrame && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFrame(null)}
            className="dark-canvas fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.article
              initial={{ opacity: 0, rotateX: -24, scale: 0.94 }}
              animate={{ opacity: 1, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: EASE }}
              style={{ transformPerspective: 1400 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c0e14] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={activeFrame.image}
                  alt={`${activeFrame.title} — ${activeFrame.personOrEvent}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e14] via-transparent to-black/35" />
                <span
                  className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] backdrop-blur"
                  style={{ color: activeFrame.accent }}
                >
                  FRAME {activeFrame.num} · {activeFrame.stamp}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFrame(null)}
                  aria-label="Close frame"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-sm text-white backdrop-blur transition hover:bg-black"
                >
                  ✕
                </button>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9aa3b5]">
                  <span className="font-semibold text-white">{activeFrame.personOrEvent}</span>
                  <span>
                    {activeFrame.location} · {activeFrame.year}
                  </span>
                </div>
                <h4 className="mt-1.5 font-display text-3xl tracking-wide text-white sm:text-4xl">
                  {activeFrame.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cfd6e3]">{activeFrame.context}</p>
                <div
                  className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white"
                  style={{ borderLeftColor: activeFrame.accent, borderLeftWidth: 3 }}
                >
                  <strong className="mr-1.5 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: activeFrame.accent }}>
                    Builder Takeaway:
                  </strong>
                  {activeFrame.takeaway}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#9aa3b5]">
                  <span>Use ← / → keys to flip frames</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const i = storyFrames.findIndex((s) => s.id === activeFrame.id);
                        setActiveFrame(storyFrames[(i - 1 + storyFrames.length) % storyFrames.length]);
                      }}
                      className="rounded-full border border-white/15 px-3 py-1 text-white hover:bg-white/10"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const i = storyFrames.findIndex((s) => s.id === activeFrame.id);
                        setActiveFrame(storyFrames[(i + 1) % storyFrames.length]);
                      }}
                      className="rounded-full border border-white/15 px-3 py-1 text-white hover:bg-white/10"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrigamiFrameCard({
  frame,
  index,
  reduced,
  onOpen,
}: {
  frame: StoryFrame;
  index: number;
  reduced: boolean;
  onOpen: () => void;
}) {
  return (
    <motion.article
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6% 0px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: EASE }}
      className="group flex flex-col [transform-style:preserve-3d]"
    >
      <button
        type="button"
        data-cursor="view"
        onClick={onOpen}
        className="flex h-full flex-col overflow-hidden rounded-2xl bg-ink-2 text-left ring-1 ring-white/10 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] hover:ring-accent-2/50"
      >
        {/* Top Leaf: Unfolds upward along bottom paper crease */}
        <motion.div
          initial={reduced ? false : { rotateX: -64, filter: 'brightness(0.55)' }}
          whileInView={{ rotateX: 0, filter: 'brightness(1)' }}
          viewport={{ once: true, margin: '-6% 0px' }}
          transition={{ duration: 0.85, delay: index * 0.08, ease: EASE }}
          style={{ transformOrigin: 'bottom center', transformPerspective: 1100 }}
          className="dark-canvas relative aspect-[16/10] w-full overflow-hidden bg-black"
        >
          <img
            src={frame.image}
            alt={`${frame.title} — ${frame.personOrEvent}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-105"
          />
          {/* Moving paper-unfold specular crease sheen */}
          {!reduced && (
            <motion.div
              aria-hidden
              initial={{ y: '90%', opacity: 0.75 }}
              whileInView={{ y: '-110%', opacity: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, delay: 0.1 + index * 0.08, ease: EASE }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent via-white/35 to-transparent"
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

          <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between gap-2">
            <span
              className="rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.18em] backdrop-blur"
              style={{ color: frame.accent }}
            >
              {frame.num} · {frame.stamp}
            </span>
            <span className="rounded bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white/85 backdrop-blur">
              {frame.year}
            </span>
          </div>

          <div className="absolute bottom-3 left-3.5 right-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">{frame.location}</p>
            <h4 className="font-display text-2xl leading-none tracking-wide text-white sm:text-[1.7rem]">
              {frame.title}
            </h4>
          </div>
        </motion.div>

        {/* Physical Paper Crease Seam */}
        <div
          aria-hidden
          className="h-px w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${frame.accent}88, transparent)`,
          }}
        />

        {/* Bottom Flap: Unfolds downward along top paper crease */}
        <motion.div
          initial={reduced ? false : { rotateX: 52, opacity: 0.35 }}
          whileInView={{ rotateX: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-6% 0px' }}
          transition={{ duration: 0.85, delay: 0.11 + index * 0.08, ease: EASE }}
          style={{ transformOrigin: 'top center', transformPerspective: 1100 }}
          className="flex flex-1 flex-col justify-between p-4 sm:p-5"
        >
          <div>
            <p className="text-xs font-semibold text-bone">{frame.personOrEvent}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-mist">{frame.context}</p>
          </div>

          <div className="mt-3.5 border-t border-white/10 pt-3">
            <p className="text-[11.5px] leading-snug text-bone/90">
              <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-2">
                Takeaway:
              </span>
              {frame.takeaway}
            </p>
          </div>
        </motion.div>
      </button>
    </motion.article>
  );
}
