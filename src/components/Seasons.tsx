import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { experience, seasons } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';
import EpisodeCard from './EpisodeCard';
import { RailButtons } from './Rail';

export default function Seasons({ onOpenOrbitalMap }: { onOpenOrbitalMap?: () => void }) {
  const [active, setActive] = useState(seasons.length - 2);
  const [notesOpen, setNotesOpen] = useState(false);
  const season = seasons[active];
  const rail = useRef<HTMLDivElement>(null);

  return (
    <>
      <SectionHeading
        kicker={`${seasons.length} chapters`}
        title="Experience & Journey"
        aside={<p className="max-w-xs text-sm text-mist">Education, internships, and the path from data workflows to full-stack systems.</p>}
      />

      {/* season selector */}
      <div className="rail gutter mb-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Experience chapters">
        {seasons.map((s, i) => (
          <button
            key={s.number}
            role="tab"
            aria-selected={i === active}
            type="button"
            onClick={() => {
              setActive(i);
              rail.current?.scrollTo({ left: 0, behavior: 'smooth' });
            }}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition ${i === active ? 'text-ink' : 'text-mist hover:text-bone'}`}
          >
            {i === active && <motion.span layoutId="season-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.5, ease: EASE }} />}
            <span className="relative block text-[10px] font-bold tracking-[0.24em]">CHAPTER {String(s.number).padStart(2, '0')}</span>
            <span className="relative block whitespace-nowrap text-sm font-semibold">{s.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={season.number}
          initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="gutter mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-4xl tracking-wide text-bone sm:text-5xl">
              <span className="text-outline mr-3">S{String(season.number).padStart(2, '0')}</span>
              {season.title}
            </h3>
            <span className="text-sm text-mist">
              {season.period} · {season.episodes.length} {season.episodes.length === 1 ? 'Episode' : 'Episodes'}
            </span>
          </div>
          <p className="gutter max-w-3xl text-[15px] leading-relaxed text-bone/75">{season.synopsis}</p>

          <div className="group/rail relative">
            <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-8 [perspective:1200px]">
              {season.episodes.map((e, i) => (
                <EpisodeCard key={e.code} episode={e} index={i} />
              ))}
            </div>
            <RailButtons rail={rail} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Expandable Role Field Notes & 3D Orbital Satellite Footprint (1-click progressive depth) */}
      <div className="gutter mt-2">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-expanded={notesOpen}
            onClick={() => setNotesOpen((v) => !v)}
            className="glass inline-flex min-h-10 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-bone transition hover:border-accent-2/50"
          >
            <span className="text-accent">✦</span>
            <span>{notesOpen ? 'Hide Internship Engineering Field Notes & Proof' : 'Inspect Internship Engineering Field Notes & Proof (3 Roles)'}</span>
            <span className="text-mist">{notesOpen ? '▴' : '▾'}</span>
          </button>

          {onOpenOrbitalMap && (
            <button
              type="button"
              onClick={onOpenOrbitalMap}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold tracking-wide text-accent-2 transition hover:border-accent hover:bg-accent/20"
            >
              <span aria-hidden>🛰</span>
              <span>Launch 3D Orbital Footprint (India → Rajasthan → Nairobi)</span>
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {notesOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                {experience.map((exp) => (
                  <article
                    key={exp.company}
                    className="flex flex-col justify-between rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-accent-2">
                          {exp.period}
                        </span>
                        <span className="text-[11px] text-smoke">{exp.place}</span>
                      </div>
                      <h4 className="mt-1.5 font-display text-2xl tracking-wide text-bone">{exp.company}</h4>
                      <p className="text-xs font-semibold text-mist">{exp.role}</p>
                      <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-bone/80">
                        {exp.fieldNotes.map((fn) => (
                          <li key={fn} className="flex gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{fn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {exp.proofImage && (
                      <figure className="dark-canvas relative mt-4 overflow-hidden rounded-xl ring-1 ring-white/10">
                        <img
                          src={exp.proofImage}
                          alt={exp.proofCaption ?? exp.company}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover"
                        />
                        {exp.proofCaption && (
                          <figcaption className="bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3 py-2 text-[10px] font-medium text-bone">
                            {exp.proofCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
