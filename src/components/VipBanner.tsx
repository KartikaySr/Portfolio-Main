import { useState } from 'react';
import { projects, type Project } from '../data/portfolio';
import type { VipContext } from '../hooks/visitorPersonalization';

export default function VipBanner({
  vip,
  onOpenProject,
  onOpenResume,
}: {
  vip: VipContext;
  onOpenProject: (p: Project) => void;
  onOpenResume: () => void;
}) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || (!vip.forTarget && !vip.lens)) return null;

  const topMatch = projects.find((p) => p.id === vip.priorityProjectIds[0]) ?? projects[0];
  const riverHref = (() => {
    const qs = new URLSearchParams(window.location.search);
    qs.set('mode', 'river');
    return `${window.location.pathname}?${qs.toString()}`;
  })();

  return (
    <aside
      aria-label="Curated visitor briefing"
      className="dark-canvas fixed bottom-5 left-1/2 z-[115] hidden w-[min(92vw,760px)] -translate-x-1/2 items-center justify-between gap-4 rounded-full border border-accent/35 bg-[#0c0e15]/92 px-4 py-2.5 text-xs text-[#f4f1ec] shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl lg:flex"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-[#080a08]">
          ✦
        </span>
        <span className="truncate">
          {vip.forTarget ? (
            <>
              Curated for <strong className="text-white">{vip.forTarget}</strong> ·{' '}
            </>
          ) : null}
          <span className="text-[#b8c4d6]">{vip.lensLabel}</span>
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenProject(topMatch)}
          className="rounded-full bg-accent px-3 py-1 font-bold text-[#080a08] transition hover:opacity-90"
        >
          Inspect {topMatch.title}
        </button>
        <a
          href={riverHref}
          className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-semibold text-white transition hover:bg-white/15"
        >
          ▶ 3D River View
        </a>
        <button
          type="button"
          onClick={onOpenResume}
          className="rounded-full border border-white/15 px-3 py-1 font-semibold text-[#cbd5e1] transition hover:text-white"
        >
          Résumé PDF
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss curated banner"
          className="ml-1 text-[#8e99ab] transition hover:text-white"
        >
          ✕
        </button>
      </div>
    </aside>
  );
}
