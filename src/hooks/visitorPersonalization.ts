import { useCallback, useEffect, useState } from 'react';
import { projects, type Project } from '../data/portfolio';

export type VisitorLens = 'ai' | 'backend' | 'fullstack' | 'founder';

export type VipContext = {
  forTarget: string | null;
  lens: VisitorLens | null;
  lensLabel: string;
  priorityProjectIds: string[];
};

export const LENS_META: Record<
  VisitorLens,
  { label: string; shortLabel: string; projectIds: string[]; riverStartId: string }
> = {
  ai: {
    label: 'Applied AI, RAG & Explainable ML Focus',
    shortLabel: 'Applied AI & ML',
    projectIds: ['mindineers', 'aetherq', 'nexus'],
    riverStartId: 'swarm',
  },
  backend: {
    label: 'Backend, Edge Resilience & Distributed Systems Focus',
    shortLabel: 'Backend & Systems',
    projectIds: ['gridforge', 'finandrome', 'aetherq'],
    riverStartId: 'dominoes',
  },
  fullstack: {
    label: 'Full-Stack Product & Collaborative Runtime Focus',
    shortLabel: 'Full-Stack Engineering',
    projectIds: ['codeambers', 'aetherq', 'gridforge'],
    riverStartId: 'loop',
  },
  founder: {
    label: 'Platform Architecture, Fieldwork & Leadership Focus',
    shortLabel: 'Builder & Founder Lens',
    projectIds: ['mindineers', 'finandrome', 'gridforge'],
    riverStartId: 'swarm',
  },
};

export function readVipContext(): VipContext {
  try {
    const qs = new URLSearchParams(window.location.search);
    // Strip control chars, bidi overrides (Trojan Source / spoofing), and HTML angle brackets
    const rawFor = (qs.get('for') || qs.get('team') || '')
      .replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069<>`"';\\]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 44);
    const rawLens = (qs.get('lens') || qs.get('focus') || '').trim().toLowerCase();
    const lens: VisitorLens | null =
      rawLens === 'ai' || rawLens === 'ml'
        ? 'ai'
        : rawLens === 'backend' || rawLens === 'systems'
          ? 'backend'
          : rawLens === 'fullstack' || rawLens === 'product'
            ? 'fullstack'
            : rawLens === 'founder' || rawLens === 'leader'
              ? 'founder'
              : null;

    // Smart auto-inference for iconic org names when ?for= is supplied without ?lens=
    let inferredLens: VisitorLens | null = lens;
    if (!inferredLens && rawFor) {
      const low = rawFor.toLowerCase();
      if (/openai|anthropic|deepmind|google|perplexity|mistral|cohere/.test(low)) inferredLens = 'ai';
      else if (/stripe|cloudflare|databricks|tesla|spacex|uber|aws/.test(low)) inferredLens = 'backend';
      else if (/meta|vercel|linear|figma|notion|cursor/.test(low)) inferredLens = 'fullstack';
      else if (/yc|y combinator|sequoia|a16z|dean|stanford|mit|harvard|ivy/.test(low)) inferredLens = 'founder';
    }

    const meta = inferredLens ? LENS_META[inferredLens] : null;
    return {
      forTarget: rawFor || null,
      lens: inferredLens,
      lensLabel: meta ? meta.label : 'Full-Stack Systems & Applied AI Overview',
      priorityProjectIds: meta ? meta.projectIds : ['mindineers', 'gridforge', 'aetherq'],
    };
  } catch {
    return {
      forTarget: null,
      lens: null,
      lensLabel: 'Full-Stack Systems & Applied AI Overview',
      priorityProjectIds: ['mindineers', 'gridforge', 'aetherq'],
    };
  }
}

export function sortProjectsForVisitor(list: Project[], vip: VipContext): Project[] {
  if (!vip.lens && !vip.forTarget) return list;
  const prio = vip.priorityProjectIds;
  return [...list].sort((a, b) => {
    const ai = prio.indexOf(a.id);
    const bi = prio.indexOf(b.id);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return 0;
  });
}

const EXPLORED_KEY = 'kartikay-explored-projects';

export function useExploredProjects() {
  const [explored, setExplored] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(EXPLORED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onSync = () => {
      try {
        const raw = window.localStorage.getItem(EXPLORED_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) setExplored(parsed);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('kartikay:explored-sync', onSync);
    return () => window.removeEventListener('kartikay:explored-sync', onSync);
  }, []);

  const markExplored = useCallback((projectId: string) => {
    setExplored((prev) => {
      if (prev.includes(projectId)) return prev;
      const next = [...prev, projectId];
      try {
        window.localStorage.setItem(EXPLORED_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent('kartikay:explored-sync'));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const recommendNext = useCallback(
    (currentId: string): Project => {
      const unread = projects.find((p) => p.id !== currentId && !explored.includes(p.id));
      return unread ?? projects.find((p) => p.id !== currentId) ?? projects[0];
    },
    [explored],
  );

  return { explored, markExplored, recommendNext };
}

const RIVER_MEM_KEY = 'kartikay-river-continuity';

export type RiverContinuity = {
  index: number;
  scene: string;
  num: string;
  title: string;
};

export function readRiverContinuity(): RiverContinuity | null {
  try {
    const raw = window.localStorage.getItem(RIVER_MEM_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data && typeof data.index === 'number' && data.index > 0 && data.index < 12 && data.scene) {
      return data as RiverContinuity;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveRiverContinuity(entry: RiverContinuity) {
  try {
    if (entry.index <= 0 || entry.index >= 12) {
      window.localStorage.removeItem(RIVER_MEM_KEY);
    } else {
      window.localStorage.setItem(RIVER_MEM_KEY, JSON.stringify(entry));
    }
  } catch {
    /* ignore */
  }
}
