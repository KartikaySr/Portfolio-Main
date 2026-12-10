import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  achievements,
  certifications,
  education,
  engineeringThesis,
  experience,
  profile,
  projects,
  seasons,
  skillCategories,
  skillEvidence,
  storyFrames,
  topPicks,
} from '../data/portfolio';
import ProjectDetailContent from './ProjectDetailContent';
import { ResumeSheet } from './ResumeViewer';
import AssistantHub from './AssistantHub';
import { useMedia } from '../hooks/useMedia';
import {
  readRiverContinuity,
  readVipContext,
  saveRiverContinuity,
  type RiverContinuity,
} from '../hooks/visitorPersonalization';
import './story-pro-mode.css';

type StoryProModeProps = {
  onBack: () => void;
};

type InteractionMode = 'ppt' | 'video' | 'cursor';
type DossierTab = 'projects' | 'frames' | 'journey' | 'skills' | 'credentials' | 'profile';

type ChapterMeta = {
  id: string;
  num: string;
  title: string;
  transition: string;
  summary: string;
  accent: string;
  projectId?: string;
  defaultTab: DossierTab;
  contextLabel: string;
  tags: string[];
};

const STORY_CHAPTERS: ChapterMeta[] = [
  {
    id: 'office',
    num: '01',
    title: 'River View — Intro',
    transition: 'Kinetic Breakout',
    summary: 'Opens with Kartikay’s portrait and flat bullets, then shatters the static slide into 3D engineering.',
    accent: '#38bdf8',
    defaultTab: 'profile',
    contextLabel: 'Kartikay Srivastava · Software Engineer (Full-Stack & Bounded AI)',
    tags: ['Open to Europe & Global', 'B.Tech AI & ML', 'Full-Stack · AI'],
  },
  {
    id: 'tower',
    num: '02',
    title: 'Engineering Trajectory',
    transition: 'Portal Climb',
    summary: 'Ascends a 3D ribbon tower from CS foundations through internships to six shipped architectures.',
    accent: '#ff6b4a',
    defaultTab: 'journey',
    contextLabel: '2019–2027 Climb · 3 Cross-Border Roles · 6 Shipped Systems',
    tags: ['3 Roles', '6 Case Studies', '236 Tests'],
  },
  {
    id: 'boat',
    num: '03',
    title: 'Real-World Data',
    transition: 'Origami Fold',
    summary: 'Cuts loose from fragile notebook assumptions — shaped by 10,000+ rows at Samatrix & logistics in Kenya.',
    accent: '#53e1d1',
    defaultTab: 'journey',
    contextLabel: 'Samatrix (10,000+ records) & Fracht Kenya (Nairobi Ops)',
    tags: ['Python · Pandas', 'Data Validation', 'Fracht Kenya'],
  },
  {
    id: 'loop',
    num: '04',
    title: 'Full-Stack Loop',
    transition: 'Bauhaus Wash',
    summary: 'Grids Apps LLC production engineering & CodeAmbers live cloud IDE turning frontend and backend together.',
    accent: '#ffc45d',
    projectId: 'codeambers',
    defaultTab: 'projects',
    contextLabel: 'Grids Apps LLC SDE Intern & CodeAmbers Collaborative IDE',
    tags: ['Grids Apps LLC', 'CodeAmbers', '33 Verified Skills'],
  },
  {
    id: 'swarm',
    num: '05',
    title: 'MindineersOS',
    transition: 'Portal In',
    summary: 'Zooms from one runtime node out to a 150+ plugin agent operating system across CLI, dashboards & cloud.',
    accent: '#c49cff',
    projectId: 'mindineers',
    defaultTab: 'projects',
    contextLabel: 'Featured System: MindineersOS · 150+ Plugin Agent Platform',
    tags: ['150+ Plugins', 'TypeScript · Bun', 'Hono · Drizzle'],
  },
  {
    id: 'dominoes',
    num: '06',
    title: 'GridForge-AI',
    transition: 'Split Flaps',
    summary: '30-step chain scaling from desk macro to monolith — modeling a 14-stage energy evidence chain & 236 tests.',
    accent: '#38bdf8',
    projectId: 'gridforge',
    defaultTab: 'projects',
    contextLabel: 'Featured System: GridForge-AI · 14 Stages · 236 Tests · 3,995 Rows',
    tags: ['Tauri · Rust', 'FastAPI', 'SQLite WAL Outbox'],
  },
  {
    id: 'calendar',
    num: '07',
    title: '2023–2027 Timeline',
    transition: 'Wall Slam',
    summary: 'Warps a flat calendar into a 3D spiral of compounding internships, hackathons, and leadership.',
    accent: '#71a7ff',
    defaultTab: 'journey',
    contextLabel: 'JECRC 2023–2027 · IIT Bombay NEC Winner · IIT Roorkee Top 4',
    tags: ['NEC 2024 Winner', 'BitByBit Top 4', '1,500+ Students'],
  },
  {
    id: 'lamp',
    num: '08',
    title: 'Nexus & Signal',
    transition: 'Portal Out',
    summary: 'From one lantern in 85,443 transactions to SHAP explainability (0.88 F1, 90% precision) & 16 credentials.',
    accent: '#71a7ff',
    projectId: 'nexus',
    defaultTab: 'projects',
    contextLabel: 'Featured System: Nexus Fraud ML · 0.88 F1 · 90% Precision · SHAP',
    tags: ['85,443 Txns', '0.88 F1 Score', 'SHAP · FastAPI'],
  },
  {
    id: 'selectall',
    num: '09',
    title: 'Full-Stack Arsenal',
    transition: 'Daybreak',
    summary: 'Orbital view of all 6 skill domains, 33 evidenced technologies, and 16 verified credentials.',
    accent: '#ffc45d',
    defaultTab: 'skills',
    contextLabel: '33 Skills across 6 Domains · 16 Verified Credentials',
    tags: ['6 Skill Groups', '16 Credentials', 'Edge to Cloud'],
  },
  {
    id: 'aim',
    num: '10',
    title: 'AetherQ Governance',
    transition: 'Laser Line',
    summary: 'Why a 1° query drift has no Undo at scale — AetherQ’s pgvector RAG & allow-listed read-only SQL policy.',
    accent: '#53e1d1',
    projectId: 'aetherq',
    defaultTab: 'projects',
    contextLabel: 'Featured System: AetherQ · Source-Linked RAG & Governed SQL',
    tags: ['Next.js · Supabase', 'pgvector RAG', 'Allow-Listed SQL'],
  },
  {
    id: 'futures',
    num: '11',
    title: 'Finandrome AI',
    transition: 'Paper Tear',
    summary: 'Interactive draggable split-world: opaque automation vs Finandrome AI’s human-authorized lending platform.',
    accent: '#ffc45d',
    projectId: 'finandrome',
    defaultTab: 'projects',
    contextLabel: 'Interactive Split (Drag Divider) · Featured: Finandrome AI',
    tags: ['Drag the Line ↔', 'Angular · Java', 'Fineract · 6 Roles'],
  },
  {
    id: 'pile',
    num: '12',
    title: 'The Engineering Cut',
    transition: 'Portal Monument',
    summary: 'Every chapter captured live along one exponential wall — landing at day one of what comes next.',
    accent: '#c49cff',
    defaultTab: 'credentials',
    contextLabel: 'Complete Portfolio Synthesis · 6 Systems · 4 Honours · 16 Credentials',
    tags: ['All Chapters', 'Live Snapshots', 'Class of 2027'],
  },
  {
    id: 'questions',
    num: '13',
    title: "Let's Build",
    transition: 'Portal Finale',
    summary: 'Types direct contact, frames the viewport, and tilts by one degree — ready to ship together.',
    accent: '#38bdf8',
    defaultTab: 'profile',
    contextLabel: `${profile.email} · Open to SWE / Backend / Applied AI Roles`,
    tags: ['Direct Contact', 'SDE Résumé PDF', 'GitHub · LinkedIn'],
  },
];

type DeckState = {
  scene: string;
  index: number;
  beat: number;
  beatCount: number;
  total: number;
  title: string;
  notes: string;
  auto: boolean;
  muted: boolean;
  execCut?: boolean;
  progress: number;
};

export default function StoryProMode({ onBack }: StoryProModeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const idleTimerRef = useRef<number | null>(null);
  const smallScreen = useMedia('(max-width: 767px)');

  const [deckReady, setDeckReady] = useState(false);
  const [interactionMode, setInteractionMode] = useState<InteractionMode>('ppt');
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [deckState, setDeckState] = useState<DeckState>({
    scene: 'office',
    index: 0,
    beat: 0,
    beatCount: 3,
    total: 13,
    title: '01 · River View — Kartikay Srivastava',
    notes:
      'I am Kartikay Srivastava — a Software Engineer specializing in full-stack systems, backend architecture, and bounded applied AI. Most portfolios hand you a static list of bullets.',
    auto: false,
    muted: false,
    progress: 0,
  });

  const [idle, setIdle] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [dossierTab, setDossierTab] = useState<DossierTab>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id ?? 'mindineers');
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [vip] = useState(() => readVipContext());
  const [resumeBookmark, setResumeBookmark] = useState<RiverContinuity | null>(() => readRiverContinuity());
  const [stagePhotoIdx, setStagePhotoIdx] = useState<number>(0);
  const [stagePhotoOpen, setStagePhotoOpen] = useState<boolean>(true);
  const initialChapterRef = useRef<string | null>(
    (() => {
      try {
        const raw = new URLSearchParams(window.location.search).get('chapter');
        if (!raw) return null;
        if (raw === 'execCut') return 'execCut';
        return STORY_CHAPTERS.some((ch) => ch.id === raw) ? raw : null;
      } catch {
        return null;
      }
    })(),
  );

  // Sync featured real-world photograph smoothly with the current River View chapter (all 8 frames)
  useEffect(() => {
    const map: Record<string, number> = {
      office: 0, // Rising Rajasthan Podium
      boat: 1, // Fracht Nairobi Field Ops
      dominoes: 4, // Tata Power Clean Energy Tribute (pairs with GridForge-AI!)
      calendar: 2, // IIT Roorkee BitByBit Top 4
      lamp: 3, // JECRC Incubation Centre Leadership
      selectall: 5, // With Amit Jain
      futures: 6, // With Shantanu Naidu
      pile: 7, // With Sanjeev Kapoor
      questions: 7,
    };
    if (deckState.scene in map) {
      setStagePhotoIdx(map[deckState.scene]);
    }
  }, [deckState.scene]);

  const currentChapter = STORY_CHAPTERS[deckState.index] ?? STORY_CHAPTERS[0];
  const hasOverlay = chaptersOpen || dossierOpen || resumeOpen;

  const wakeChrome = useCallback(() => {
    setIdle(false);
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setIdle(true);
    }, 3400);
  }, []);

  useEffect(() => {
    wakeChrome();
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [wakeChrome]);

  const sendDeckCommand = useCallback((cmd: string, extra: Record<string, unknown> = {}) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage({ type: 'story-pro:cmd', cmd, ...extra }, window.location.origin);
  }, []);

  const focusStage = useCallback(() => {
    window.setTimeout(() => {
      iframeRef.current?.focus();
      sendDeckCommand('focus');
    }, 30);
  }, [sendDeckCommand]);

  const switchInteractionMode = useCallback(
    (nextMode: InteractionMode) => {
      wakeChrome();
      if (nextMode === 'video' && interactionMode === 'video') {
        // Clicking "Play as a Video" again toggles play/pause (or replays if finished)
        const atEnd = deckState.index >= STORY_CHAPTERS.length - 1 && deckState.beat >= deckState.beatCount - 1;
        if (atEnd && !deckState.auto) {
          sendDeckCommand('replayVideo');
        } else {
          sendDeckCommand('auto', { value: !deckState.auto });
        }
        focusStage();
        return;
      }
      setInteractionMode(nextMode);
      sendDeckCommand('setMode', { mode: nextMode, play: nextMode === 'video' });
      focusStage();
    },
    [deckState.auto, deckState.beat, deckState.beatCount, deckState.index, focusStage, interactionMode, sendDeckCommand, wakeChrome],
  );

  const openContextualDossier = useCallback((chapter: ChapterMeta) => {
    if (chapter.projectId) {
      setSelectedProjectId(chapter.projectId);
      setDossierTab('projects');
    } else {
      setDossierTab(chapter.defaultTab);
    }
    setChaptersOpen(false);
    setResumeOpen(false);
    setDossierOpen(true);
  }, []);

  const openProfileCard = useCallback(() => {
    setDossierTab('profile');
    setChaptersOpen(false);
    setResumeOpen(false);
    setDossierOpen(true);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current ?? document.documentElement;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (iframeRef.current?.contentWindow && event.source !== iframeRef.current.contentWindow) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'story-pro:ready') {
        setDeckReady(true);
        sendDeckCommand('setMode', { mode: interactionMode, play: interactionMode === 'video' });
        if (initialChapterRef.current) {
          const target = initialChapterRef.current;
          initialChapterRef.current = null;
          window.setTimeout(() => {
            if (target === 'execCut') {
              setInteractionMode('video');
              sendDeckCommand('execCut');
            } else {
              sendDeckCommand('jump', { target, beat: 0 });
            }
          }, 80);
        }
        return;
      }

      if (data.type === 'story-pro:activity') {
        wakeChrome();
        if (typeof data.mx === 'number' && typeof data.my === 'number') {
          setCursorCoords({ x: data.mx, y: data.my });
        }
        return;
      }

      if (data.type === 'story-pro:state') {
        setDeckReady(true);
        const nextAuto = Boolean(data.auto);
        const idx = typeof data.index === 'number' ? data.index : 0;
        const chMeta = STORY_CHAPTERS[idx] ?? STORY_CHAPTERS[0];
        setDeckState({
          scene: data.scene,
          index: idx,
          beat: data.beat,
          beatCount: data.beatCount || 1,
          total: data.total || 13,
          title: data.title,
          notes: data.notes || '',
          auto: nextAuto,
          muted: Boolean(data.muted),
          execCut: Boolean(data.execCut),
          progress: typeof data.progress === 'number' ? data.progress : idx / 13,
        });
        if (idx > 0) {
          setResumeBookmark(null);
          saveRiverContinuity({ index: idx, scene: chMeta.id, num: chMeta.num, title: chMeta.title });
        }
        if (nextAuto && interactionMode !== 'video') {
          setInteractionMode('video');
        }
        return;
      }

      if (data.type === 'story-pro:shortcut') {
        wakeChrome();
        const k = String(data.key || '').toLowerCase();
        if (k === 'n') setNotesOpen((v) => !v);
        else if (k === 'o') {
          setDossierOpen(false);
          setResumeOpen(false);
          setChaptersOpen((v) => !v);
        } else if (k === 'e') {
          setChaptersOpen(false);
          setResumeOpen(false);
          setDossierOpen((v) => {
            if (!v) {
              const ch = STORY_CHAPTERS[deckState.index] ?? STORY_CHAPTERS[0];
              if (ch.projectId) {
                setSelectedProjectId(ch.projectId);
                setDossierTab('projects');
              } else {
                setDossierTab(ch.defaultTab);
              }
            }
            return !v;
          });
        } else if (k === 'r') {
          setChaptersOpen(false);
          setDossierOpen(false);
          setResumeOpen((v) => !v);
        } else if (k === '?') {
          setHelpOpen((v) => !v);
        } else if (k === 'f') {
          toggleFullscreen();
        } else if (k === 'escape') {
          setChaptersOpen(false);
          setDossierOpen(false);
          setResumeOpen(false);
          setHelpOpen(false);
        }
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [deckState.index, interactionMode, sendDeckCommand, toggleFullscreen, wakeChrome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (chaptersOpen || dossierOpen || resumeOpen || helpOpen) {
          setChaptersOpen(false);
          setDossierOpen(false);
          setResumeOpen(false);
          setHelpOpen(false);
          focusStage();
        }
      } else if (!hasOverlay) {
        if (e.key === '1') switchInteractionMode('ppt');
        else if (e.key === '2') switchInteractionMode('video');
        else if (e.key === '3') switchInteractionMode('cursor');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chaptersOpen, dossierOpen, resumeOpen, helpOpen, hasOverlay, focusStage, switchInteractionMode]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? projects[0],
    [selectedProjectId],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleVideoScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const scaled = frac * STORY_CHAPTERS.length;
    const chIdx = Math.min(STORY_CHAPTERS.length - 1, Math.floor(scaled));
    const targetChapter = STORY_CHAPTERS[chIdx];
    sendDeckCommand('jump', {
      target: targetChapter.id,
      beat: 0,
      keepAuto: true,
    });
    focusStage();
  };

  const progressPercent = Math.round(
    Math.max(
      0,
      Math.min(
        100,
        (deckState.progress || (deckState.index + (deckState.beat + 0.5) / Math.max(1, deckState.beatCount)) / 13) *
          100,
      ),
    ),
  );

  return (
    <div
      ref={rootRef}
      className={`story-pro-root mode-${interactionMode} ${idle ? 'is-idle' : ''} ${
        hasOverlay || helpOpen || notesOpen ? 'has-panel' : ''
      }`}
      onPointerMove={wakeChrome}
    >
      {/* Full-window 60fps WebGL2 3D River View Engine (cache-busted & sandboxed same-origin) */}
      <iframe
        ref={iframeRef}
        src="/the-last-boring-portfolio.html?quick&v=river5"
        title="Kartikay Srivastava — River View 3D Interactive Story"
        className="story-pro-stage-frame"
        sandbox="allow-scripts allow-same-origin"
        allow="autoplay; fullscreen"
        onLoad={() => focusStage()}
      />

      {/* Smooth loading veil so WebGL2 initializes without blank flashes */}
      <div
        aria-hidden={deckReady}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 45,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          background: 'radial-gradient(circle at 50% 35%, #0c192a 0%, #05070c 72%)',
          opacity: deckReady ? 0 : 1,
          pointerEvents: deckReady ? 'none' : 'auto',
          transition: 'opacity 480ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '2px solid rgba(56, 189, 248, 0.22)',
            borderTopColor: '#38bdf8',
            animation: 'spin 0.85s linear infinite',
          }}
        />
        <span
          style={{
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 11,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#9cc2e6',
          }}
        >
          Initializing River View · 13 WebGL2 Worlds
        </span>
      </div>

      {/* Top Precision-Aligned 3-Zone Bar */}
      <header className="story-pro-topbar story-pro-chrome">
        {/* ZONE 1 (LEFT): Kartikay Portrait + River View Identity & Chapter Selector */}
        <div className="story-pro-brand-cluster">
          <button
            type="button"
            className="story-pro-avatar-btn"
            onClick={openProfileCard}
            title="Kartikay Srivastava — Open Profile & Highlights"
          >
            <span className="story-pro-avatar">
              <img src={profile.portrait.src} alt={profile.portrait.alt} />
            </span>
            <span className="story-pro-avatar-status" aria-hidden="true" />
          </button>

          <div className="story-pro-id-copy">
            <div className="story-pro-kicker-row">
              <span className="story-pro-kicker">River View</span>
              <span className="story-pro-kicker-sep">·</span>
              <span className="story-pro-owner-name story-pro-hide-mobile">{profile.fullName}</span>
            </div>
            <button
              type="button"
              className="story-pro-chapter-trigger"
              onClick={() => {
                setDossierOpen(false);
                setResumeOpen(false);
                setChaptersOpen((v) => !v);
              }}
              title="Open all 13 chapters (O)"
            >
              <span className="story-pro-chapter-label">
                {currentChapter.num}/13 · {currentChapter.title}
              </span>
              <span className="story-pro-beats" aria-label={`Beat ${deckState.beat + 1} of ${deckState.beatCount}`}>
                {Array.from({ length: deckState.beatCount }).map((_, idx) => (
                  <i
                    key={idx}
                    className={`story-pro-beat-dot ${
                      idx === deckState.beat ? 'is-active' : idx < deckState.beat ? 'is-done' : ''
                    }`}
                  />
                ))}
              </span>
              <span className="story-pro-caret">▾</span>
            </button>
          </div>
        </div>

        {/* ZONE 2 (CENTER): Signature 3-Mode Experience Switcher */}
        <nav className="story-pro-mode-dock" aria-label="River View interaction mode">
          <button
            type="button"
            className={`story-pro-mode-pill ${interactionMode === 'ppt' ? 'is-selected' : ''}`}
            onClick={() => switchInteractionMode('ppt')}
            title="Step through chapters & beats manually like a presentation (1)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="3" width="20" height="14" rx="2.5" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <span>Interact as a PPT</span>
          </button>

          <button
            type="button"
            className={`story-pro-mode-pill story-pro-mode-video ${interactionMode === 'video' ? 'is-selected' : ''} ${
              interactionMode === 'video' && deckState.auto ? 'is-playing' : ''
            }`}
            onClick={() => switchInteractionMode('video')}
            title="Automatically play all 13 3D chapters from start to finish as a continuous film (2)"
          >
            {interactionMode === 'video' && deckState.auto ? (
              <span className="story-pro-live-pulse" aria-hidden="true" />
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 5.5v13l11-6.5-11-6.5z" />
              </svg>
            )}
            <span>{interactionMode === 'video' && deckState.auto ? 'Playing as Video' : 'Play as a Video'}</span>
          </button>

          <button
            type="button"
            className={`story-pro-mode-pill ${interactionMode === 'cursor' ? 'is-selected' : ''}`}
            onClick={() => switchInteractionMode('cursor')}
            title="Sweep cursor to orbit 3D depth & scroll to flow across chapters (3)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4l7.07 17 2.51-7.39L21 11.07z" />
            </svg>
            <span>Explore through Cursor</span>
          </button>
        </nav>

        {/* ZONE 3 (RIGHT): Portfolio Evidence, Chapters, Sound, Résumé & Modes */}
        <div className="story-pro-actions">
          <button
            type="button"
            className={`story-pro-btn ${dossierOpen ? 'is-active' : 'story-pro-btn-accent'}`}
            onClick={() => {
              if (dossierOpen) {
                setDossierOpen(false);
                focusStage();
              } else {
                openContextualDossier(currentChapter);
              }
            }}
          >
            <span>✦ Dossier</span>
            <span className="story-pro-kbd story-pro-hide-compact">E</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn ${dossierOpen && dossierTab === 'frames' ? 'is-active' : ''}`}
            onClick={() => {
              setChaptersOpen(false);
              setResumeOpen(false);
              setDossierTab('frames');
              setDossierOpen(true);
            }}
            title="Inspect all 8 real-world fieldwork & builder encounter photos"
          >
            <span>◈ Photos ({storyFrames.length})</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-hide-mobile ${chaptersOpen ? 'is-active' : ''}`}
            onClick={() => {
              setDossierOpen(false);
              setResumeOpen(false);
              setChaptersOpen((v) => !v);
            }}
          >
            <span>Chapters</span>
            <span className="story-pro-kbd story-pro-hide-compact">O</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-icon-btn story-pro-hide-mobile ${!deckState.muted ? 'is-active' : ''}`}
            onClick={() => {
              sendDeckCommand('mute');
              focusStage();
            }}
            title={deckState.muted ? 'Unmute procedural WebAudio (M)' : 'Mute procedural WebAudio (M)'}
            aria-label={deckState.muted ? 'Unmute sound' : 'Mute sound'}
          >
            <span>{deckState.muted ? '🔇' : '🔊'}</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn ${resumeOpen ? 'is-active' : ''}`}
            onClick={() => {
              setChaptersOpen(false);
              setDossierOpen(false);
              setResumeOpen((v) => !v);
            }}
          >
            <span>⤓ Résumé</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-icon-btn story-pro-hide-mobile ${helpOpen ? 'is-active' : ''}`}
            onClick={() => {
              setHelpOpen((v) => !v);
              focusStage();
            }}
            aria-label="Controls help"
            title="Controls & Shortcuts (?)"
          >
            <span>?</span>
          </button>

          <button
            type="button"
            className="story-pro-btn story-pro-modes-exit"
            onClick={onBack}
            title="Return to Choose Your View"
          >
            <span>⇄ Modes</span>
          </button>
        </div>
      </header>

      {/* VIP Curation or Returning-Visitor Continuity Ribbon */}
      {!hasOverlay && !notesOpen && (vip.forTarget || vip.lens || (resumeBookmark && deckState.index === 0)) && (
        <div
          className="story-pro-chrome"
          style={{
            position: 'fixed',
            left: stagePhotoOpen && !smallScreen ? 280 : 'max(16px, env(safe-area-inset-left, 16px))',
            bottom: 'calc(68px + env(safe-area-inset-bottom, 0px))',
            zIndex: 28,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            maxWidth: 'calc(100vw - 32px)',
          }}
        >
          {(vip.forTarget || vip.lens) && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '7px 13px',
                borderRadius: 999,
                background: 'rgba(8, 13, 22, 0.88)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                backdropFilter: 'blur(18px)',
                fontSize: 12,
                color: '#e6effa',
                boxShadow: '0 12px 32px rgba(0,0,0,0.35)',
              }}
            >
              <span style={{ color: '#38bdf8', fontWeight: 800 }}>✦</span>
              <span>
                {vip.forTarget ? (
                  <>
                    Curated for <strong>{vip.forTarget}</strong> ·{' '}
                  </>
                ) : null}
                <span style={{ color: '#9cc2e6' }}>{vip.lensLabel}</span>
              </span>
              <button
                type="button"
                style={{
                  all: 'unset',
                  cursor: 'pointer',
                  padding: '2px 9px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #38bdf8, #2dd4bf)',
                  color: '#04131d',
                  fontWeight: 700,
                  fontSize: 11,
                }}
                onClick={() => {
                  setInteractionMode('video');
                  sendDeckCommand('execCut');
                  focusStage();
                }}
              >
                ⚡ Play 60s Cut
              </button>
            </div>
          )}

          {resumeBookmark && deckState.index === 0 && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 12px',
                borderRadius: 999,
                background: 'rgba(8, 13, 22, 0.86)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                backdropFilter: 'blur(18px)',
                fontSize: 12,
                color: '#dce5f2',
              }}
            >
              <button
                type="button"
                style={{ all: 'unset', cursor: 'pointer', fontWeight: 700, color: '#7dd3fc' }}
                onClick={() => {
                  sendDeckCommand('jump', { target: resumeBookmark.scene, beat: 0 });
                  setResumeBookmark(null);
                  focusStage();
                }}
              >
                ↻ Resume Ch. {resumeBookmark.num} · {resumeBookmark.title} →
              </button>
              <button
                type="button"
                aria-label="Dismiss resume prompt"
                style={{ all: 'unset', cursor: 'pointer', color: '#8b95a7', fontSize: 12 }}
                onClick={() => setResumeBookmark(null)}
              >
                ✕
              </button>
            </div>
          )}
        </div>
      )}

      {/* Story Narration / Cinema Subtitles Ribbon */}
      {notesOpen && !hasOverlay && deckState.notes && (
        <aside className="story-pro-notes-bar" aria-live="polite">
          <div className="story-pro-notes-head">
            <span>
              River View · Ch. {currentChapter.num} · Beat {deckState.beat + 1}/{deckState.beatCount}
            </span>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <button
                type="button"
                style={{ all: 'unset', cursor: 'pointer', color: '#38bdf8', fontWeight: 700 }}
                onClick={() => openContextualDossier(currentChapter)}
              >
                Inspect evidence ↗
              </button>
              <button
                type="button"
                style={{ all: 'unset', cursor: 'pointer', color: '#9ba3b5' }}
                onClick={() => setNotesOpen(false)}
                title="Hide narration (N)"
              >
                ✕
              </button>
            </div>
          </div>
          <p>{deckState.notes}</p>
        </aside>
      )}

      {/* Chapter 13 Finale Direct Action Strip */}
      {deckState.scene === 'questions' && !hasOverlay && !notesOpen && (
        <div className="story-pro-finale-strip">
          <button type="button" className="story-pro-btn story-pro-btn-accent" onClick={copyEmail}>
            {copiedEmail ? '✓ Copied kartikaymg57@gmail.com' : `✉ Copy ${profile.email}`}
          </button>
          <button type="button" className="story-pro-btn" onClick={() => setResumeOpen(true)}>
            ⤓ View SDE Résumé
          </button>
          <a className="story-pro-btn" href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a className="story-pro-btn" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <button
            type="button"
            className="story-pro-btn"
            onClick={() => {
              sendDeckCommand('replayVideo');
              setInteractionMode('video');
              focusStage();
            }}
          >
            ↺ Replay Full Video
          </button>
        </div>
      )}

      {/* Shortcuts Help Popover */}
      {helpOpen && !hasOverlay && (
        <aside className="story-pro-help-card" role="dialog" aria-label="River View controls">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <strong style={{ fontSize: 14, color: '#fff' }}>River View Controls</strong>
            <button
              type="button"
              style={{ all: 'unset', cursor: 'pointer', color: '#9ba3b5', fontSize: 14 }}
              onClick={() => setHelpOpen(false)}
            >
              ✕
            </button>
          </div>
          <div className="story-pro-help-grid">
            <span className="story-pro-kbd">1 / 2 / 3</span>
            <span style={{ color: '#cfd5e2' }}>Switch PPT / Video / Cursor modes</span>
            <span className="story-pro-kbd">Space / →</span>
            <span style={{ color: '#cfd5e2' }}>Next beat or 3D chapter</span>
            <span className="story-pro-kbd">←</span>
            <span style={{ color: '#cfd5e2' }}>Previous beat or chapter</span>
            <span className="story-pro-kbd">Scroll ↕</span>
            <span style={{ color: '#cfd5e2' }}>Flow chapters in Cursor mode</span>
            <span className="story-pro-kbd">E / O</span>
            <span style={{ color: '#cfd5e2' }}>Open Portfolio Dossier / All Chapters</span>
            <span className="story-pro-kbd">N / M</span>
            <span style={{ color: '#cfd5e2' }}>Toggle Narration / WebAudio Sound</span>
            <span className="story-pro-kbd">R / F</span>
            <span style={{ color: '#cfd5e2' }}>Open Résumé PDF / Fullscreen</span>
            <span className="story-pro-kbd">Drag ↔</span>
            <span style={{ color: '#cfd5e2' }}>Interactive world divider on Ch. 11</span>
          </div>
        </aside>
      )}

      {/* Bottom Context Pill + Mode-Adaptive Transport */}
      <div className="story-pro-bottombar story-pro-chrome">
        <button
          type="button"
          className="story-pro-context-card"
          onClick={() => openContextualDossier(currentChapter)}
          title="Inspect portfolio evidence for this chapter"
        >
          <span
            className="story-pro-context-dot"
            style={{ color: currentChapter.accent, background: currentChapter.accent }}
          />
          <span className="story-pro-context-text">
            <strong>{deckReady ? currentChapter.contextLabel : 'Initializing River View WebGL2 Engine…'}</strong>
          </span>
          <span className="story-pro-context-cta story-pro-hide-mobile">Inspect ↗</span>
        </button>

        {/* MODE 1 TRANSPORT: INTERACT AS A PPT */}
        {interactionMode === 'ppt' && (
          <div className="story-pro-transport">
            <button
              type="button"
              className={`story-pro-btn story-pro-hide-mobile ${notesOpen ? 'is-active' : ''}`}
              onClick={() => {
                setNotesOpen((v) => !v);
                focusStage();
              }}
              title="Toggle slide narration notes (N)"
            >
              <span>Notes</span>
              <span className="story-pro-kbd">N</span>
            </button>
            <button
              type="button"
              className="story-pro-btn"
              onClick={() => {
                sendDeckCommand('back');
                focusStage();
              }}
              aria-label="Previous slide beat"
            >
              ← Prev
            </button>
            <button
              type="button"
              className="story-pro-btn story-pro-btn-accent"
              onClick={() => {
                sendDeckCommand('advance');
                focusStage();
              }}
              aria-label="Next slide beat"
            >
              Next Slide →
            </button>
          </div>
        )}

        {/* MODE 2 TRANSPORT: PLAY AS A VIDEO */}
        {interactionMode === 'video' && (
          <div className="story-pro-video-bar" role="region" aria-label="Video playback controls">
            <button
              type="button"
              className="story-pro-video-toggle"
              onClick={() => {
                const atEnd =
                  deckState.index >= STORY_CHAPTERS.length - 1 && deckState.beat >= deckState.beatCount - 1;
                if (atEnd && !deckState.auto) {
                  sendDeckCommand('replayVideo');
                } else {
                  sendDeckCommand('auto', { value: !deckState.auto });
                }
                focusStage();
              }}
              title={deckState.auto ? 'Pause video playback (Space / Click)' : 'Resume video playback'}
            >
              {deckState.auto ? '⏸ Pause' : '▶ Play'}
            </button>

            <div
              className="story-pro-video-scrubber"
              onClick={handleVideoScrub}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  sendDeckCommand('advance');
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  sendDeckCommand('back');
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  sendDeckCommand('jump', { target: STORY_CHAPTERS[0].id, beat: 0, keepAuto: deckState.auto });
                } else if (e.key === 'End') {
                  e.preventDefault();
                  sendDeckCommand('jump', { target: STORY_CHAPTERS[STORY_CHAPTERS.length - 1].id, beat: 0, keepAuto: false });
                }
              }}
              role="slider"
              aria-label="Story video timeline"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
              tabIndex={0}
              title="Click or use arrow keys along the river timeline to scrub"
            >
              <div className="story-pro-video-track">
                <div className="story-pro-video-fill" style={{ width: `${progressPercent}%` }} />
              </div>
              <span className="story-pro-video-meta">
                Ch. {currentChapter.num}/13 · {progressPercent}%
              </span>
            </div>

            <button
              type="button"
              className={`story-pro-video-mini ${deckState.execCut ? 'is-active' : ''}`}
              onClick={() => {
                if (deckState.execCut) {
                  sendDeckCommand('replayVideo');
                } else {
                  sendDeckCommand('execCut');
                }
                focusStage();
              }}
              title="Play the 60-second 5-chapter Executive Highlight Cut"
            >
              ⚡ 60s Cut
            </button>

            <button
              type="button"
              className={`story-pro-video-mini story-pro-hide-mobile ${notesOpen ? 'is-active' : ''}`}
              onClick={() => {
                setNotesOpen((v) => !v);
                focusStage();
              }}
              title="Toggle cinema captions (N)"
            >
              CC
            </button>

            <button
              type="button"
              className="story-pro-video-mini"
              onClick={() => {
                sendDeckCommand('replayVideo');
                focusStage();
              }}
              title="Replay full 13-chapter video from start"
            >
              ↺
            </button>
          </div>
        )}

        {/* MODE 3 TRANSPORT: EXPLORE THROUGH CURSOR */}
        {interactionMode === 'cursor' && (
          <div className="story-pro-cursor-hud">
            <span className="story-pro-cursor-radar" aria-hidden="true">
              <i
                style={{
                  transform: `translate(${cursorCoords.x * 6}px, ${-cursorCoords.y * 6}px)`,
                }}
              />
            </span>
            <span className="story-pro-cursor-hint">
              <span className="story-pro-hide-mobile">Move cursor to orbit 3D · Scroll to flow</span>
              <span className="story-pro-only-mobile">Touch &amp; swipe 3D depth</span>
            </span>
            <div className="story-pro-cursor-steppers">
              <button
                type="button"
                onClick={() => {
                  sendDeckCommand('back');
                  focusStage();
                }}
                aria-label="Flow back"
                title="Previous beat"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => {
                  sendDeckCommand('advance');
                  focusStage();
                }}
                aria-label="Flow forward"
                title="Next beat"
              >
                ›
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 13-Chapter Segmented River Rail */}
      <nav className="story-pro-rail" aria-label="Jump to River View chapter">
        {STORY_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={idx === deckState.index ? 'is-current' : idx < deckState.index ? 'is-past' : ''}
            title={`${ch.num} · ${ch.title}`}
            aria-label={`Jump to chapter ${ch.num}: ${ch.title}`}
            onClick={() => {
              sendDeckCommand('jump', {
                target: ch.id,
                beat: 0,
                keepAuto: interactionMode === 'video',
              });
              focusStage();
            }}
          />
        ))}
      </nav>

      {/* Live Chapter-Synced 3D Origami Photo Card right on the River View Stage */}
      {!hasOverlay && !notesOpen && (
        <div className="story-pro-stage-photo-wrap story-pro-chrome">
          {stagePhotoOpen ? (
            (() => {
              const activePhoto = storyFrames[stagePhotoIdx] ?? storyFrames[0];
              return (
                <aside className="story-pro-stage-photo-card" aria-label={`Story frame: ${activePhoto.title}`}>
                  <div className="story-pro-stage-photo-media">
                    <button
                      type="button"
                      className="story-pro-stage-photo-imgbtn"
                      onClick={() => {
                        setDossierTab('frames');
                        setDossierOpen(true);
                      }}
                      title="Open all 6 fieldwork & builder encounter frames"
                    >
                      <img src={activePhoto.image} alt={`${activePhoto.title} — ${activePhoto.personOrEvent}`} />
                      <span className="story-pro-stage-photo-stamp" style={{ color: activePhoto.accent }}>
                        {activePhoto.num} · {activePhoto.stamp}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="story-pro-stage-photo-min"
                      onClick={() => setStagePhotoOpen(false)}
                      aria-label="Minimize photo card"
                      title="Minimize photo card"
                    >
                      −
                    </button>
                  </div>
                  <div className="story-pro-stage-photo-body">
                    <div className="story-pro-stage-photo-head">
                      <strong>{activePhoto.title}</strong>
                      <span>{activePhoto.year}</span>
                    </div>
                    <p>{activePhoto.personOrEvent}</p>
                    <div className="story-pro-stage-photo-footer">
                      <div className="story-pro-stage-photo-dots" role="tablist" aria-label="Switch real-world photo">
                        {storyFrames.map((sf, idx) => (
                          <button
                            key={sf.id}
                            type="button"
                            role="tab"
                            aria-selected={idx === stagePhotoIdx}
                            aria-label={`${sf.num}: ${sf.title}`}
                            title={`${sf.num} · ${sf.title}`}
                            className={idx === stagePhotoIdx ? 'is-active' : ''}
                            onClick={() => setStagePhotoIdx(idx)}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        className="story-pro-stage-photo-all"
                        onClick={() => {
                          setDossierTab('frames');
                          setDossierOpen(true);
                        }}
                      >
                        All {storyFrames.length} ↗
                      </button>
                    </div>
                  </div>
                </aside>
              );
            })()
          ) : (
            <button
              type="button"
              className="story-pro-btn"
              onClick={() => setStagePhotoOpen(true)}
              title="Show live fieldwork & encounter photo card"
            >
              <span>◈ Show Photo ({stagePhotoIdx + 1}/{storyFrames.length})</span>
            </button>
          )}
        </div>
      )}

      {/* Floating 3D Mandy AI Guide inside River View */}
      {!hasOverlay && (
        <AssistantHub
          mode="river"
          onNavigate={() => {}}
          onOpenResume={() => {
            setChaptersOpen(false);
            setDossierOpen(false);
            setResumeOpen(true);
          }}
          onOpenProject={(pid) => {
            setSelectedProjectId(pid);
            setDossierTab('projects');
            setChaptersOpen(false);
            setResumeOpen(false);
            setDossierOpen(true);
          }}
          onJumpChapter={(sceneId) => {
            sendDeckCommand('jump', { target: sceneId, beat: 0 });
            focusStage();
          }}
          onRiverAction={(action) => {
            if (action === 'execCut') {
              setInteractionMode('video');
              sendDeckCommand('execCut');
              focusStage();
            } else if (action === 'video') {
              switchInteractionMode('video');
            } else if (action === 'moments') {
              setChaptersOpen(false);
              setResumeOpen(false);
              setDossierTab('frames');
              setDossierOpen(true);
            } else if (action === 'dossier') {
              openContextualDossier(currentChapter);
            } else if (action === 'portfolio') {
              const qs = new URLSearchParams(window.location.search);
              qs.delete('mode');
              qs.delete('chapter');
              try {
                sessionStorage.setItem('kartikay-engineering-profile', 'portfolio');
              } catch {
                /* ignore */
              }
              const next = qs.toString() ? `${window.location.pathname}?${qs.toString()}` : window.location.pathname;
              window.location.assign(next);
            }
          }}
        />
      )}

      {/* OVERLAY 1: All 13 Chapters Storyboard Grid */}
      {chaptersOpen && (
        <div className="story-pro-backdrop" role="dialog" aria-modal="true" aria-label="River View Chapters">
          <div className="story-pro-panel-header">
            <div className="story-pro-panel-title">
              <span>River View · 13 Interactive WebGL2 Worlds</span>
              <h2>Choose a Chapter</h2>
            </div>
            <button
              type="button"
              className="story-pro-btn"
              onClick={() => {
                setChaptersOpen(false);
                focusStage();
              }}
            >
              ✕ Return to River View
            </button>
          </div>
          <div className="story-pro-panel-body">
            <div className="story-pro-chapters-grid">
              {STORY_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`story-pro-chapter-card ${idx === deckState.index ? 'is-current' : ''}`}
                  onClick={() => {
                    setChaptersOpen(false);
                    sendDeckCommand('jump', {
                      target: ch.id,
                      beat: 0,
                      keepAuto: interactionMode === 'video',
                    });
                    focusStage();
                  }}
                >
                  <div>
                    <div className="story-pro-chapter-card-top">
                      <span style={{ color: ch.accent, fontWeight: 700 }}>CHAPTER {ch.num}</span>
                      <span>{ch.transition}</span>
                    </div>
                    <h3>{ch.title}</h3>
                    <p>{ch.summary}</p>
                  </div>
                  <div className="story-pro-chapter-tags">
                    {ch.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* OVERLAY 2: Complete Portfolio Evidence & Case Study Dossier */}
      {dossierOpen && (
        <div className="story-pro-backdrop" role="dialog" aria-modal="true" aria-label="Portfolio Evidence Dossier">
          <div className="story-pro-panel-header">
            <div className="story-pro-panel-title">
              <span>
                River View · Synced with Ch. {currentChapter.num} ({currentChapter.title})
              </span>
              <h2>Kartikay Srivastava — Engineering Evidence Dossier</h2>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="story-pro-btn"
                onClick={() => {
                  setDossierOpen(false);
                  setResumeOpen(true);
                }}
              >
                ⤓ Open Résumé PDF
              </button>
              <button
                type="button"
                className="story-pro-btn story-pro-btn-accent"
                onClick={() => {
                  setDossierOpen(false);
                  focusStage();
                }}
              >
                ✕ Back to River View
              </button>
            </div>
          </div>

          <div className="story-pro-panel-body">
            <div className="story-pro-tabs" role="tablist">
              {(
                [
                  ['projects', `Case Studies (${projects.length})`],
                  ['frames', `Fieldwork & Encounters (${storyFrames.length})`],
                  ['journey', `Experience & Education`],
                  ['skills', `Skills & Proof (33)`],
                  ['credentials', `Awards & Credentials (${certifications.length})`],
                  ['profile', `Profile, Thesis & Links`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={dossierTab === id}
                  className={`story-pro-tab ${dossierTab === id ? 'is-active' : ''}`}
                  onClick={() => setDossierTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="story-pro-dossier-wrap">
              {/* TAB 1: ALL 6 PROJECTS */}
              {dossierTab === 'projects' && selectedProject && (
                <div className="story-pro-projects-layout">
                  <div className="story-pro-project-list">
                    {projects.map((proj, i) => {
                      const linkedChapter = STORY_CHAPTERS.find((c) => c.projectId === proj.id);
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          style={{ '--proj-accent': proj.palette.accent } as CSSProperties}
                          className={`story-pro-project-item ${proj.id === selectedProject.id ? 'is-selected' : ''}`}
                          onClick={() => setSelectedProjectId(proj.id)}
                        >
                          <small>
                            0{i + 1} · {proj.year} {linkedChapter ? `· Ch. ${linkedChapter.num}` : ''}
                          </small>
                          <strong>{proj.title}</strong>
                          <span>{proj.status}</span>
                        </button>
                      );
                    })}
                  </div>

                  <article className="story-pro-project-detail">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 12,
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: 11,
                            letterSpacing: '0.16em',
                            color: selectedProject.palette.accent,
                          }}
                        >
                          {selectedProject.genre}
                        </span>
                        <h3 style={{ margin: '6px 0 0', fontSize: 28, color: '#fff' }}>{selectedProject.title}</h3>
                      </div>

                      {STORY_CHAPTERS.find((c) => c.projectId === selectedProject.id) && (
                        <button
                          type="button"
                          className="story-pro-btn story-pro-btn-accent"
                          onClick={() => {
                            const ch = STORY_CHAPTERS.find((c) => c.projectId === selectedProject.id)!;
                            setDossierOpen(false);
                            sendDeckCommand('jump', {
                              target: ch.id,
                              beat: 0,
                              keepAuto: interactionMode === 'video',
                            });
                            focusStage();
                          }}
                        >
                          ▶ Open 3D Chapter ({STORY_CHAPTERS.find((c) => c.projectId === selectedProject.id)!.num})
                        </button>
                      )}
                    </div>

                    <ProjectDetailContent project={selectedProject} />
                  </article>
                </div>
              )}

              {/* TAB 1B: 8 REAL-WORLD FIELDWORK & BUILDER ENCOUNTER FRAMES */}
              {dossierTab === 'frames' && (
                <div style={{ display: 'grid', gap: 18 }}>
                  <p style={{ margin: 0, fontSize: 14, color: '#b9c3d4', maxWidth: 820, lineHeight: 1.6 }}>
                    Real-world fieldwork, national podiums, clean-energy expos, and builder encounters — the exact 8 frames woven into Chapter 01’s rapid-flip breakout and Chapter 12’s golden-hour 3D monument wall.
                  </p>
                  <div className="story-pro-cards-grid">
                    {storyFrames.map((frame) => (
                      <article
                        key={frame.id}
                        className="story-pro-info-card"
                        style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                      >
                        <div style={{ position: 'relative', aspectRatio: '16 / 10', background: '#05070c' }}>
                          <img
                            src={frame.image}
                            alt={`${frame.title} — ${frame.personOrEvent}`}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              top: 10,
                              left: 12,
                              padding: '3px 9px',
                              borderRadius: 999,
                              background: 'rgba(6, 9, 15, 0.78)',
                              fontFamily: 'JetBrains Mono, monospace',
                              fontSize: 10,
                              fontWeight: 700,
                              color: frame.accent,
                            }}
                          >
                            {frame.num} · {frame.stamp}
                          </span>
                        </div>
                        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                          <small style={{ marginBottom: 0 }}>
                            {frame.location} · {frame.year}
                          </small>
                          <h3 style={{ margin: 0 }}>{frame.title}</h3>
                          <div style={{ fontSize: 12, fontWeight: 600, color: '#dce4f2' }}>{frame.personOrEvent}</div>
                          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#b8c2d4' }}>{frame.context}</p>
                          <div
                            style={{
                              marginTop: 'auto',
                              paddingTop: 10,
                              borderTop: '1px solid rgba(255,255,255,0.08)',
                              fontSize: 12,
                              lineHeight: 1.5,
                              color: '#eef3fb',
                            }}
                          >
                            <strong style={{ color: frame.accent }}>Takeaway: </strong>
                            {frame.takeaway}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: EXPERIENCE, EDUCATION & SEASONS */}
              {dossierTab === 'journey' && (
                <div style={{ display: 'grid', gap: 28 }}>
                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>Work Experience</h3>
                    <div className="story-pro-cards-grid">
                      {experience.map((exp) => (
                        <div key={exp.company} className="story-pro-info-card">
                          <small>{exp.period}</small>
                          <h3>{exp.role}</h3>
                          <div className="story-pro-sub">
                            {exp.company} · {exp.place}
                          </div>
                          <ul>
                            {exp.points.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                            {exp.fieldNotes.map((fn) => (
                              <li key={fn} style={{ color: '#9fb4cc' }}>
                                {fn}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>Education</h3>
                    <div className="story-pro-cards-grid">
                      {education.map((ed) => (
                        <div key={ed.school} className="story-pro-info-card">
                          <small>{ed.period}</small>
                          <h3>{ed.school}</h3>
                          <div className="story-pro-sub">{ed.place}</div>
                          <p style={{ margin: '0 0 6px', fontSize: 14, color: '#eef1f7', fontWeight: 600 }}>
                            {ed.degree}
                          </p>
                          <p style={{ margin: 0, fontSize: 13, color: '#38bdf8', fontWeight: 700 }}>{ed.score}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>
                      Narrative Arc (3 Seasons · 7 Episodes)
                    </h3>
                    <div className="story-pro-cards-grid">
                      {seasons.map((s) => (
                        <div key={s.number} className="story-pro-info-card">
                          <small>
                            Season 0{s.number} · {s.period}
                          </small>
                          <h3>{s.title}</h3>
                          <div className="story-pro-sub">{s.synopsis}</div>
                          <ul>
                            {s.episodes.map((ep) => (
                              <li key={ep.code}>
                                <strong style={{ color: '#fff' }}>
                                  {ep.code} — {ep.title}:
                                </strong>{' '}
                                {ep.description}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: 33 TECHNICAL SKILLS + EVIDENCE MAP */}
              {dossierTab === 'skills' && (
                <div style={{ display: 'grid', gap: 22 }}>
                  <div className="story-pro-info-card" style={{ borderColor: 'rgba(56, 189, 248, 0.4)' }}>
                    <small>Live Skill Proof Inspector · Click any skill below</small>
                    <h3>{selectedSkill}</h3>
                    <div className="story-pro-sub" style={{ marginBottom: 0, color: '#dfe5f2', fontSize: 14 }}>
                      Demonstrated in:{' '}
                      <strong style={{ color: '#38bdf8' }}>
                        {(skillEvidence[selectedSkill] ?? ['Portfolio engineering work']).join(' · ')}
                      </strong>
                    </div>
                  </div>

                  <div className="story-pro-cards-grid">
                    {skillCategories.map((cat) => (
                      <div key={cat.id} className="story-pro-info-card">
                        <small>{cat.subtitle}</small>
                        <h3>{cat.title}</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                          {cat.skills.map((sk) => (
                            <button
                              key={sk.name}
                              type="button"
                              className={`story-pro-skill-pill ${selectedSkill === sk.name ? 'is-active' : ''}`}
                              onClick={() => setSelectedSkill(sk.name)}
                            >
                              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#38bdf8' }}>
                                {sk.mono}
                              </span>
                              <span>{sk.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: AWARDS, LEADERSHIP & 16 CREDENTIALS */}
              {dossierTab === 'credentials' && (
                <div style={{ display: 'grid', gap: 28 }}>
                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>Honours &amp; Leadership</h3>
                    <div className="story-pro-cards-grid">
                      {achievements.map((ach) => (
                        <div key={ach.id} className="story-pro-info-card">
                          <small>{ach.laurel}</small>
                          <h3>{ach.title}</h3>
                          <div className="story-pro-sub">{ach.org}</div>
                          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: '#d6dce8' }}>{ach.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 14,
                        flexWrap: 'wrap',
                        gap: 10,
                      }}
                    >
                      <h3 style={{ margin: 0, fontSize: 18, color: '#fff' }}>
                        Verified Certifications ({certifications.length})
                      </h3>
                      <a
                        href={profile.links.credentials}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="story-pro-btn"
                      >
                        Open Google Drive Credential Vault ↗
                      </a>
                    </div>
                    <div className="story-pro-cards-grid">
                      {certifications.map((cert) => {
                        const href = cert.link ?? cert.image;
                        return (
                          <div key={`${cert.issuer}-${cert.name}`} className="story-pro-info-card">
                            <small>{cert.issuer}</small>
                            <h3 style={{ fontSize: 15.5 }}>{cert.name}</h3>
                            {cert.date && <div className="story-pro-sub">{cert.date}</div>}
                            {href && (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'inline-block',
                                  marginTop: 8,
                                  fontSize: 12.5,
                                  fontWeight: 700,
                                  color: '#38bdf8',
                                  textDecoration: 'none',
                                }}
                              >
                                {cert.image ? 'View credential asset ↗' : 'Verify credential ↗'}
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: PROFILE, HIGHLIGHTS & DIRECT LINKS */}
              {dossierTab === 'profile' && (
                <div style={{ display: 'grid', gap: 24 }}>
                  <div
                    className="story-pro-info-card"
                    style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: 22, alignItems: 'center' }}
                  >
                    <div
                      style={{
                        width: 104,
                        height: 104,
                        borderRadius: 24,
                        overflow: 'hidden',
                        background: 'radial-gradient(circle at 50% 30%, #1c5678, #07131e)',
                        border: '1.5px solid rgba(56, 189, 248, 0.55)',
                        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
                      }}
                    >
                      <img
                        src={profile.portrait.src}
                        alt={profile.portrait.alt}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                      />
                    </div>
                    <div>
                      <small>
                        {profile.role} · {profile.location}
                      </small>
                      <h3 style={{ fontSize: 24, marginBottom: 8 }}>{profile.fullName}</h3>
                      <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.6, color: '#d8deea', maxWidth: 760 }}>
                        {profile.intro}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        <button type="button" className="story-pro-btn story-pro-btn-accent" onClick={copyEmail}>
                          {copiedEmail ? '✓ Email copied' : `✉ ${profile.email}`}
                        </button>
                        <a className="story-pro-btn" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                          GitHub ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                          LinkedIn ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.leetcode} target="_blank" rel="noopener noreferrer">
                          LeetCode ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.x} target="_blank" rel="noopener noreferrer">
                          X / Twitter ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.youtube} target="_blank" rel="noopener noreferrer">
                          YouTube ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.website} target="_blank" rel="noopener noreferrer">
                          kartikaysrivastava.in ↗
                        </a>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>
                      Engineering Thesis · 4 Core Systems Questions
                    </h3>
                    <div className="story-pro-cards-grid">
                      {engineeringThesis.map((item) => (
                        <div key={item.num} className="story-pro-info-card">
                          <small>Question {item.num}</small>
                          <h3 style={{ fontSize: 15.5, lineHeight: 1.4 }}>{item.question}</h3>
                          <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.55, color: '#c8d2e3' }}>
                            {item.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>10 Engineering Highlights</h3>
                    <div className="story-pro-cards-grid">
                      {topPicks.map((pick) => (
                        <div key={`${pick.label}-${pick.title}`} className="story-pro-info-card">
                          <small style={{ color: pick.palette.accent }}>{pick.label}</small>
                          <h3>{pick.title}</h3>
                          <div className="story-pro-sub" style={{ marginBottom: 0 }}>
                            {pick.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* OVERLAY 3: Self-Contained SDE Résumé Viewer */}
      {resumeOpen && (
        <div className="story-pro-backdrop" role="dialog" aria-modal="true" aria-label="SDE Résumé">
          <div className="story-pro-panel-header">
            <div className="story-pro-panel-title">
              <span>{profile.fullName} · Official SDE Résumé</span>
              <h2>Curriculum Vitae</h2>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href={profile.resumePdf}
                download={profile.resumeName}
                className="story-pro-btn story-pro-btn-accent"
              >
                ⤓ Download PDF
              </a>
              <button
                type="button"
                className="story-pro-btn"
                onClick={() => {
                  setResumeOpen(false);
                  focusStage();
                }}
              >
                ✕ Close
              </button>
            </div>
          </div>
          <div className="story-pro-panel-body" style={{ display: 'flex', flexDirection: 'column' }}>
            {smallScreen ? (
              <div style={{ maxWidth: 920, margin: '0 auto', width: '100%' }}>
                <ResumeSheet />
              </div>
            ) : (
              <iframe
                title="Kartikay Srivastava SDE Résumé PDF"
                src={`${profile.resumePdf}#view=FitH`}
                style={{
                  flex: 1,
                  minHeight: '76vh',
                  width: '100%',
                  maxWidth: 1120,
                  margin: '0 auto',
                  border: 0,
                  borderRadius: 16,
                  background: '#ffffff',
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
