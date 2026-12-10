import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { projects, viewerProfiles, type ProfileId, type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinueWatching from './components/ContinueWatching';
import Scene from './components/Scene';
import About from './components/About';
import Seasons from './components/Seasons';
import Originals from './components/Originals';
import TopPicks from './components/TopPicks';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeViewer';
import FinalCTA from './components/FinalCTA';
import AssistantHub from './components/AssistantHub';
import CommandPalette from './components/CommandPalette';
import VipBanner from './components/VipBanner';
import { EASE } from './components/fx';
import { readVipContext } from './hooks/visitorPersonalization';

// Heavy modes & overlays load on demand so initial paint stays instantaneous.
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const EngineeringColophon = lazy(() => import('./components/EngineeringColophon'));
const OrbitalFootprintModal = lazy(() => import('./components/OrbitalFootprintModal'));
const StoryProMode = lazy(() => import('./components/StoryProMode'));

type Stage = 'opening' | 'profiles' | 'home';
type AppMode = 'full' | 'swarm' | 'river';

const STORAGE_KEY = 'kartikay-engineering-profile';

declare global {
  interface Window {
    __swarmRebuild?: { stop: (reveal: boolean) => void };
  }
}

function readStoredProfile(): ProfileId | null {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY);
    return viewerProfiles.some((p) => p.id === v) ? (v as ProfileId) : null;
  } catch {
    return null;
  }
}

function parseAppMode(): AppMode {
  try {
    const mode = new URLSearchParams(window.location.search).get('mode');
    if (mode === 'swarm') return 'swarm';
    if (mode === 'river' || mode === 'story-pro' || mode === 'story') return 'river';
    return 'full';
  } catch {
    return 'full';
  }
}

function buildModeUrl(targetMode?: 'swarm' | 'river', chapter?: string) {
  const qs = new URLSearchParams(window.location.search);
  qs.delete('chapter');
  if (targetMode) qs.set('mode', targetMode);
  else qs.delete('mode');
  if (targetMode === 'river' && chapter) qs.set('chapter', chapter);
  const query = qs.toString();
  return query ? `${window.location.pathname}?${query}` : window.location.pathname;
}

function RiverLoadingFallback() {
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-[#05070c] text-[#f4f1ec]"
      role="status"
      aria-live="polite"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#38bdf8]/25 border-t-[#38bdf8]" />
      <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9cc2e6]">
        Entering River View · 3D Engine
      </p>
    </div>
  );
}

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>(parseAppMode);
  const [returnToSelector, setReturnToSelector] = useState(false);

  // Sync browser Back/Forward seamlessly between Full Portfolio and River View
  useEffect(() => {
    const onPopState = () => {
      const next = parseAppMode();
      if (next === 'swarm' || appMode === 'swarm') {
        window.location.reload();
        return;
      }
      setAppMode(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [appMode]);

  const openRiverSeamless = useCallback((chapter?: string) => {
    const nextUrl = buildModeUrl('river', chapter);
    window.history.pushState({ mode: 'river' }, '', nextUrl);
    setReturnToSelector(false);
    setAppMode('river');
  }, []);

  const exitRiverToModes = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    window.history.pushState({ mode: 'full' }, '', buildModeUrl());
    setReturnToSelector(true);
    setAppMode('full');
  }, []);

  if (appMode === 'swarm') {
    return (
      <SmoothScrollProvider>
        <Series swarmMode onEnterRiver={openRiverSeamless} />
      </SmoothScrollProvider>
    );
  }

  if (appMode === 'river') {
    return (
      <Suspense fallback={<RiverLoadingFallback />}>
        <StoryProMode onBack={exitRiverToModes} />
      </Suspense>
    );
  }

  return (
    <SmoothScrollProvider>
      <Series initialStage={returnToSelector ? 'profiles' : undefined} onEnterRiver={openRiverSeamless} />
    </SmoothScrollProvider>
  );
}

function Series({
  swarmMode = false,
  initialStage,
  onEnterRiver,
}: {
  swarmMode?: boolean;
  initialStage?: Stage;
  onEnterRiver: (chapter?: string) => void;
}) {
  const stored = readStoredProfile();
  const [stage, setStage] = useState<Stage>(initialStage ?? (swarmMode || stored ? 'home' : 'opening'));
  const [profileId, setProfileId] = useState<ProfileId>(stored ?? 'portfolio');
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [colophonOpen, setColophonOpen] = useState(false);
  const [orbitalOpen, setOrbitalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [vip] = useState(() => readVipContext());
  const { scrollTo, lock, unlock } = useSmoothScroll();

  useEffect(() => {
    if (initialStage) setStage(initialStage);
  }, [initialStage]);

  useEffect(() => {
    if (!swarmMode) return;
    if (document.querySelector('script[data-swarm-rebuild]')) return;
    const script = document.createElement('script');
    script.src = '/swarm-rebuild.js';
    script.async = false;
    script.dataset.swarmRebuild = 'true';
    document.body.appendChild(script);
  }, [swarmMode]);

  const order = viewerProfiles.find((p) => p.id === profileId)!.order;

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const pickProfile = useCallback(
    (id: ProfileId) => {
      setProfileId(id);
      try {
        sessionStorage.setItem(STORAGE_KEY, id);
      } catch {
        /* storage unavailable — profile simply won't persist */
      }
      if (stage !== 'home') {
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        const p = viewerProfiles.find((v) => v.id === id)!;
        setToast(`Now watching as ${p.name} — ${p.blurb.toLowerCase()}`);
        scrollTo(0, { offset: 0 });
      }
    },
    [stage, scrollTo],
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const closeIntro = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  const openProjectById = useCallback((projectId: string) => {
    const found = projects.find((p) => p.id === projectId);
    if (found) setProject(found);
  }, []);
  const switchTheme = useCallback((theme: 'default' | 'light' | 'pikachu' | 'electric') => {
    try {
      window.localStorage.setItem('kartikay-color-theme', theme);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('kartikay:theme-change', { detail: theme }));
  }, []);
  const openRiverChapter = useCallback(
    (chapter?: string) => {
      if (swarmMode) {
        window.location.assign(buildModeUrl('river', chapter));
      } else {
        onEnterRiver(chapter);
      }
    },
    [swarmMode, onEnterRiver],
  );

  const sections: Record<SectionId, ReactNode> = {
    about: <About />,
    journey: <Seasons onOpenOrbitalMap={() => setOrbitalOpen(true)} />,
    originals: <Originals onOpen={setProject} />,
    picks: <TopPicks />,
    skills: <Skills />,
    moments: <Achievements />,
    story: <ResumeSection onView={() => setResumeOpen(true)} />,
  };

  return (
    <LayoutGroup>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[220] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-ink focus:shadow-xl"
      >
        Skip to main content
      </a>
      <div className="grain" aria-hidden />
      <CustomCursor />

      <AnimatePresence>
        {stage === 'opening' && <OpeningSequence key="opening" onDone={() => setStage('profiles')} />}
        {stage === 'profiles' && (
          <ProfileSelector
            key="profiles"
            onPick={pickProfile}
            onSwarm={() => {
              window.location.assign(buildModeUrl('swarm'));
            }}
            onRiver={() => {
              onEnterRiver();
            }}
          />
        )}
      </AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.85, ease: EASE }}>
          <Navbar
            order={order}
            profileId={profileId}
            onSwitch={pickProfile}
            onOpenModes={() => {
              if (swarmMode) {
                window.__swarmRebuild?.stop(true);
                window.history.replaceState({}, '', buildModeUrl());
                try {
                  sessionStorage.removeItem(STORAGE_KEY);
                } catch {
                  /* ignore */
                }
                window.location.reload();
                return;
              }
              setStage('profiles');
            }}
          />
          <main id="main-content">
            <Hero key={`hero-${profileId}`} onPlay={() => setPlaying(true)} onResume={() => setResumeOpen(true)} profileId={profileId} />
            <ContinueWatching order={order} />
            {order.map((id) => (
              <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                {sections[id]}
              </Scene>
            ))}
            <FinalCTA onReplay={() => setStage('opening')} onOpenColophon={() => setColophonOpen(true)} />
          </main>
        </motion.div>
      )}

      {stage === 'home' && !swarmMode && (
        <VipBanner vip={vip} onOpenProject={setProject} onOpenResume={() => setResumeOpen(true)} />
      )}

      {stage === 'home' && (
        <AssistantHub
          onNavigate={(target) => scrollTo(`#${target}`)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenProject={openProjectById}
          onOpenOrbitalMap={() => setOrbitalOpen(true)}
          onLaunchRiver={openRiverChapter}
          onSwitchTheme={switchTheme}
        />
      )}

      {stage === 'home' && (
        <CommandPalette
          onNavigate={(target) => scrollTo(`#${target}`)}
          onOpenProject={setProject}
          onOpenResume={() => setResumeOpen(true)}
          onOpenColophon={() => setColophonOpen(true)}
          onOpenOrbitalMap={() => setOrbitalOpen(true)}
          onOpenRiver={() => openRiverChapter()}
          onToast={setToast}
        />
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{playing && <PlayIntro key="intro" onClose={closeIntro} />}</AnimatePresence>
        <AnimatePresence>
          {project && (
            <ProjectModal
              key="project"
              project={project}
              onClose={closeProject}
              onSwitch={setProject}
              onWatchRiver={(chapter) => {
                setProject(null);
                openRiverChapter(chapter);
              }}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
        <AnimatePresence>{colophonOpen && <EngineeringColophon key="colophon" onClose={() => setColophonOpen(false)} />}</AnimatePresence>
        <AnimatePresence>
          {orbitalOpen && (
            <OrbitalFootprintModal
              key="orbital"
              onClose={() => setOrbitalOpen(false)}
              onOpenProject={openProjectById}
              onWatchRiver={(chapter) => {
                setOrbitalOpen(false);
                openRiverChapter(chapter);
              }}
            />
          )}
        </AnimatePresence>
      </Suspense>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            className="glass fixed bottom-6 left-1/2 z-[150] w-[min(92vw,420px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-sm text-bone"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
