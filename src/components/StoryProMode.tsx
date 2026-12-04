import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  seasons,
  skillCategories,
  skillEvidence,
  topPicks,
} from '../data/portfolio';
import ProjectDetailContent from './ProjectDetailContent';
import { ResumeSheet } from './ResumeViewer';
import { useMedia } from '../hooks/useMedia';
import './story-pro-mode.css';

type StoryProModeProps = {
  onBack: () => void;
};

type DossierTab = 'projects' | 'journey' | 'skills' | 'credentials' | 'profile';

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
    title: 'The Last Boring Portfolio',
    transition: 'Kinetic Breakout',
    summary: 'Starts as a static résumé slide, deletes the flat bullets, and breaks open into 3D engineering.',
    accent: '#b9ff4a',
    defaultTab: 'profile',
    contextLabel: 'Kartikay Srivastava · B.Tech CSE (AI & ML) · CGPA 8.72/10',
    tags: ['Jaipur, India', 'JECRC University', 'Full-Stack · AI/ML'],
  },
  {
    id: 'tower',
    num: '02',
    title: 'Engineering Trajectory',
    transition: 'Portal Climb',
    summary: 'Ascends a 3D ribbon tower from CS foundations through internships to six shipped architectures.',
    accent: '#ff6b4a',
    defaultTab: 'journey',
    contextLabel: '2019–2027 Climb · 3 Internships · 6 Systems · Class of 2027',
    tags: ['8.72 CGPA', '3 Roles', '6 Case Studies'],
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
    accent: '#b9ff4a',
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
    accent: '#b9ff4a',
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
};

export default function StoryProMode({ onBack }: StoryProModeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const idleTimerRef = useRef<number | null>(null);
  const smallScreen = useMedia('(max-width: 767px)');

  const [deckReady, setDeckReady] = useState(false);
  const [deckState, setDeckState] = useState<DeckState>({
    scene: 'office',
    index: 0,
    beat: 0,
    beatCount: 3,
    total: 13,
    title: '01 · The Last Boring Portfolio',
    notes:
      'I am Kartikay Srivastava — a Jaipur-based Software Engineer and B.Tech CSE (AI & ML) undergraduate at JECRC University (CGPA 8.72/10). Most portfolios hand you a static list of bullets.',
    auto: false,
    muted: false,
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

  const currentChapter = STORY_CHAPTERS[deckState.index] ?? STORY_CHAPTERS[0];
  const hasOverlay = chaptersOpen || dossierOpen || resumeOpen;

  const wakeChrome = useCallback(() => {
    setIdle(false);
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setIdle(true);
    }, 3200);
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
    win.postMessage({ type: 'story-pro:cmd', cmd, ...extra }, '*');
  }, []);

  const focusStage = useCallback(() => {
    window.setTimeout(() => {
      iframeRef.current?.focus();
      sendDeckCommand('focus');
    }, 30);
  }, [sendDeckCommand]);

  const openContextualDossier = useCallback(
    (chapter: ChapterMeta) => {
      if (chapter.projectId) {
        setSelectedProjectId(chapter.projectId);
        setDossierTab('projects');
      } else {
        setDossierTab(chapter.defaultTab);
      }
      setChaptersOpen(false);
      setResumeOpen(false);
      setDossierOpen(true);
    },
    [],
  );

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
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'story-pro:ready') {
        setDeckReady(true);
        return;
      }

      if (data.type === 'story-pro:activity') {
        wakeChrome();
        return;
      }

      if (data.type === 'story-pro:state') {
        setDeckReady(true);
        setDeckState({
          scene: data.scene,
          index: data.index,
          beat: data.beat,
          beatCount: data.beatCount || 1,
          total: data.total || 13,
          title: data.title,
          notes: data.notes || '',
          auto: Boolean(data.auto),
          muted: Boolean(data.muted),
        });
        wakeChrome();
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
  }, [deckState.index, toggleFullscreen, wakeChrome]);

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
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chaptersOpen, dossierOpen, resumeOpen, helpOpen, focusStage]);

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

  return (
    <div
      ref={rootRef}
      className={`story-pro-root ${idle ? 'is-idle' : ''} ${hasOverlay || helpOpen || notesOpen ? 'has-panel' : ''}`}
      onPointerMove={wakeChrome}
    >
      {/* Full-window 60fps WebGL2 3D Presentation Engine */}
      <iframe
        ref={iframeRef}
        src="/the-last-boring-portfolio.html?quick"
        title="Kartikay Srivastava — Story Pro 3D Presentation"
        className="story-pro-stage-frame"
        allow="autoplay; fullscreen"
        onLoad={() => focusStage()}
      />

      {/* Top Cinema Control Bar */}
      <header className="story-pro-topbar story-pro-chrome">
        <div className="story-pro-brand-cluster">
          <span className="story-pro-avatar">
            <img src={profile.portrait.src} alt={profile.portrait.alt} />
          </span>
          <div className="story-pro-id-copy">
            <span className="story-pro-kicker">Story Pro Mode · 3D Deck</span>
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
              <span>
                {currentChapter.num} / 13 · {currentChapter.title}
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
              <span style={{ opacity: 0.6, fontSize: 10 }}>▾</span>
            </button>
          </div>
        </div>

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
            <span>✦ Portfolio Dossier</span>
            <span className="story-pro-kbd story-pro-hide-mobile">E</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn ${chaptersOpen ? 'is-active' : ''}`}
            onClick={() => {
              setDossierOpen(false);
              setResumeOpen(false);
              setChaptersOpen((v) => !v);
            }}
          >
            <span>Chapters</span>
            <span className="story-pro-kbd story-pro-hide-mobile">O</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-hide-mobile ${notesOpen ? 'is-active' : ''}`}
            onClick={() => {
              setNotesOpen((v) => !v);
              focusStage();
            }}
          >
            <span>Narration</span>
            <span className="story-pro-kbd">N</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-hide-mobile ${deckState.auto ? 'is-active' : ''}`}
            onClick={() => {
              sendDeckCommand('auto');
              focusStage();
            }}
            title="Autoplay presentation (A)"
          >
            <span>{deckState.auto ? '⏸ Auto' : '▶ Auto'}</span>
            <span className="story-pro-kbd">A</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-hide-mobile ${!deckState.muted ? 'is-active' : ''}`}
            onClick={() => {
              sendDeckCommand('mute');
              focusStage();
            }}
            title="Toggle procedural sound (M)"
          >
            <span>{deckState.muted ? '🔇 Muted' : '🔊 Sound'}</span>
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
            <span className="story-pro-kbd story-pro-hide-mobile">R</span>
          </button>

          <button
            type="button"
            className={`story-pro-btn story-pro-hide-mobile ${helpOpen ? 'is-active' : ''}`}
            onClick={() => {
              setHelpOpen((v) => !v);
              focusStage();
            }}
            aria-label="Controls help"
          >
            <span>?</span>
          </button>

          <button type="button" className="story-pro-btn" onClick={onBack}>
            <span>↗ Change view</span>
          </button>
        </div>
      </header>

      {/* Director / Story Narration Ribbon */}
      {notesOpen && !hasOverlay && deckState.notes && (
        <aside className="story-pro-notes-bar" aria-live="polite">
          <div className="story-pro-notes-head">
            <span>
              Chapter {currentChapter.num} · Beat {deckState.beat + 1}/{deckState.beatCount} · Story Narration
            </span>
            <button
              type="button"
              style={{ all: 'unset', cursor: 'pointer', color: '#b9ff4a' }}
              onClick={() => openContextualDossier(currentChapter)}
            >
              Inspect linked evidence ↗
            </button>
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
          <button
            type="button"
            className="story-pro-btn"
            onClick={() => {
              setResumeOpen(true);
            }}
          >
            ⤓ View SDE Résumé
          </button>
          <a className="story-pro-btn" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a className="story-pro-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <button
            type="button"
            className="story-pro-btn"
            onClick={() => {
              sendDeckCommand('jump', { target: 'office', beat: 0 });
              focusStage();
            }}
          >
            ↺ Replay Ch. 01
          </button>
        </div>
      )}

      {/* Shortcuts Help Popover */}
      {helpOpen && !hasOverlay && (
        <aside className="story-pro-help-card" role="dialog" aria-label="Story Pro controls">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <strong style={{ fontSize: 14, color: '#fff' }}>Story Pro Controls</strong>
            <button
              type="button"
              style={{ all: 'unset', cursor: 'pointer', color: '#9ba3b5', fontSize: 14 }}
              onClick={() => setHelpOpen(false)}
            >
              ✕
            </button>
          </div>
          <div className="story-pro-help-grid">
            <span className="story-pro-kbd">Space / → / Click</span>
            <span style={{ color: '#cfd5e2' }}>Next beat or 3D chapter</span>
            <span className="story-pro-kbd">← / Right-click</span>
            <span style={{ color: '#cfd5e2' }}>Previous beat or chapter</span>
            <span className="story-pro-kbd">E</span>
            <span style={{ color: '#cfd5e2' }}>Open Portfolio Dossier &amp; Case Studies</span>
            <span className="story-pro-kbd">O</span>
            <span style={{ color: '#cfd5e2' }}>All 13 3D Storyboard Chapters</span>
            <span className="story-pro-kbd">N</span>
            <span style={{ color: '#cfd5e2' }}>Toggle live Story Narration</span>
            <span className="story-pro-kbd">A / M</span>
            <span style={{ color: '#cfd5e2' }}>Toggle Autoplay / WebAudio Sound</span>
            <span className="story-pro-kbd">R / F</span>
            <span style={{ color: '#cfd5e2' }}>Open Résumé PDF / Fullscreen</span>
            <span className="story-pro-kbd">Drag ↔</span>
            <span style={{ color: '#cfd5e2' }}>Interactive world divider on Ch. 11</span>
          </div>
        </aside>
      )}

      {/* Bottom Context Pill + Prev/Next Transport */}
      <div className="story-pro-bottombar story-pro-chrome">
        <button
          type="button"
          className="story-pro-context-card"
          onClick={() => openContextualDossier(currentChapter)}
          title="Inspect portfolio evidence for this chapter"
        >
          <span className="story-pro-context-dot" style={{ color: currentChapter.accent, background: currentChapter.accent }} />
          <span className="story-pro-context-text">
            <strong>{deckReady ? currentChapter.contextLabel : 'Initializing WebGL2 3D Story Engine…'}</strong>
          </span>
          <span className="story-pro-context-cta story-pro-hide-mobile">Inspect ↗</span>
        </button>

        <div className="story-pro-transport">
          <button
            type="button"
            className="story-pro-btn"
            onClick={() => {
              sendDeckCommand('back');
              focusStage();
            }}
            aria-label="Previous beat"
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
            aria-label="Next beat"
          >
            Next →
          </button>
        </div>
      </div>

      {/* 13-Chapter Segmented Progress Rail */}
      <nav className="story-pro-rail" aria-label="Jump to story chapter">
        {STORY_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={idx === deckState.index ? 'is-current' : idx < deckState.index ? 'is-past' : ''}
            title={`${ch.num} · ${ch.title}`}
            aria-label={`Jump to chapter ${ch.num}: ${ch.title}`}
            onClick={() => {
              sendDeckCommand('jump', { target: ch.id, beat: 0 });
              focusStage();
            }}
          />
        ))}
      </nav>

      {/* OVERLAY 1: All 13 Chapters Storyboard Grid */}
      {chaptersOpen && (
        <div className="story-pro-backdrop" role="dialog" aria-modal="true" aria-label="Story Pro Chapters">
          <div className="story-pro-panel-header">
            <div className="story-pro-panel-title">
              <span>The Last Boring Portfolio · 13 Interactive WebGL2 Worlds</span>
              <h2>Choose a Story Chapter</h2>
            </div>
            <button
              type="button"
              className="story-pro-btn"
              onClick={() => {
                setChaptersOpen(false);
                focusStage();
              }}
            >
              ✕ Return to 3D Stage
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
                    sendDeckCommand('jump', { target: ch.id, beat: 0 });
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
              <span>Synced with Ch. {currentChapter.num} · {currentChapter.title}</span>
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
                ✕ Back to 3D Story
              </button>
            </div>
          </div>

          <div className="story-pro-panel-body">
            <div className="story-pro-tabs" role="tablist">
              {(
                [
                  ['projects', `Case Studies (${projects.length})`],
                  ['journey', `Experience & Education`],
                  ['skills', `Skills & Proof (33)`],
                  ['credentials', `Awards & Credentials (${certifications.length})`],
                  ['profile', `Profile, Highlights & Links`],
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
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
                            sendDeckCommand('jump', { target: ch.id, beat: 0 });
                            focusStage();
                          }}
                        >
                          ▶ Watch 3D Chapter ({STORY_CHAPTERS.find((c) => c.projectId === selectedProject.id)!.num})
                        </button>
                      )}
                    </div>

                    <ProjectDetailContent project={selectedProject} />
                  </article>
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
                          <p style={{ margin: '0 0 6px', fontSize: 14, color: '#eef1f7', fontWeight: 600 }}>{ed.degree}</p>
                          <p style={{ margin: 0, fontSize: 13, color: '#b9ff4a', fontWeight: 700 }}>{ed.score}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 14px', fontSize: 18, color: '#fff' }}>Narrative Arc (3 Seasons · 7 Episodes)</h3>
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
                  <div className="story-pro-info-card" style={{ borderColor: 'rgba(185, 255, 74, 0.35)' }}>
                    <small>Live Skill Proof Inspector · Click any skill below</small>
                    <h3>{selectedSkill}</h3>
                    <div className="story-pro-sub" style={{ marginBottom: 0, color: '#dfe5f2', fontSize: 14 }}>
                      Demonstrated in:{' '}
                      <strong style={{ color: '#b9ff4a' }}>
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
                              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#b9ff4a' }}>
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
                      <h3 style={{ margin: 0, fontSize: 18, color: '#fff' }}>
                        Verified Certifications ({certifications.length})
                      </h3>
                      <a
                        href={profile.links.credentials}
                        target="_blank"
                        rel="noreferrer"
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
                                rel="noreferrer"
                                style={{
                                  display: 'inline-block',
                                  marginTop: 8,
                                  fontSize: 12.5,
                                  fontWeight: 700,
                                  color: '#b9ff4a',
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
                        width: 96,
                        height: 96,
                        borderRadius: 20,
                        overflow: 'hidden',
                        background: 'radial-gradient(circle at 50% 30%, #355a12, #090c08)',
                        border: '1px solid rgba(185, 255, 74, 0.45)',
                      }}
                    >
                      <img
                        src={profile.portrait.src}
                        alt={profile.portrait.alt}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                      />
                    </div>
                    <div>
                      <small>{profile.role} · {profile.location}</small>
                      <h3 style={{ fontSize: 24, marginBottom: 8 }}>{profile.fullName}</h3>
                      <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.6, color: '#d8deea', maxWidth: 760 }}>
                        {profile.intro}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        <button type="button" className="story-pro-btn story-pro-btn-accent" onClick={copyEmail}>
                          {copiedEmail ? '✓ Email copied' : `✉ ${profile.email}`}
                        </button>
                        <a className="story-pro-btn" href={profile.links.github} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                          LinkedIn ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.leetcode} target="_blank" rel="noreferrer">
                          LeetCode ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.x} target="_blank" rel="noreferrer">
                          X / Twitter ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.youtube} target="_blank" rel="noreferrer">
                          YouTube ↗
                        </a>
                        <a className="story-pro-btn" href={profile.links.website} target="_blank" rel="noreferrer">
                          kartikaysrivastava.in ↗
                        </a>
                      </div>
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
