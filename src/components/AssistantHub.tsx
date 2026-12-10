import { useEffect, useRef, useState, type FormEvent } from 'react';
import { profile, projects } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import Mandy3DAvatar, {
  readStoredMandyPersona,
  setMandyPersona,
  type MandyPersona,
} from './Mandy3DAvatar';
import MandyRoleMatcher from './MandyRoleMatcher';

type NavigationTarget = 'top' | 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story' | 'contact';
type PortfolioThemeId = 'default' | 'light' | 'pikachu' | 'electric';
type CitationId =
  | 'mindineers'
  | 'gridforge'
  | 'aetherq'
  | 'nexus'
  | 'finandrome'
  | 'codeambers'
  | 'resume'
  | 'orbital'
  | 'moments'
  | 'river60'
  | 'contact';

type ChatMessage = { role: 'assistant' | 'user'; text: string; citations?: CitationId[] };
type AssistantResponse = {
  reply: string;
  navigateTo: NavigationTarget | null;
  openProject?: string | null;
  openResume: boolean;
  openOrbitalMap?: boolean;
  setTheme?: PortfolioThemeId | null;
  launchRiver?: string | null;
  citations?: CitationId[];
};

const CITATION_LABELS: Record<CitationId, string> = {
  mindineers: 'MindineersOS ↗',
  gridforge: 'GridForge-AI ↗',
  aetherq: 'AetherQ SQL Sandbox ↗',
  nexus: 'Nexus Fraud ML ↗',
  finandrome: 'Finandrome AI ↗',
  codeambers: 'CodeAmbers IDE ↗',
  resume: '⤓ Curriculum Vitae',
  orbital: '🛰 3D Orbital Map',
  moments: '◈ 8 Fieldwork Photos',
  river60: '⚡ 60s 3D Executive Cut',
  contact: '✉ Direct Contact',
};

const TOUR_STOPS: {
  id: string;
  step: string;
  title: string;
  note: string;
  section: NavigationTarget;
  ctaLabel: string;
  ctaAction: 'sandbox' | 'orbital' | 'river' | 'resume';
}[] = [
  {
    id: 'systems',
    step: '01 / 04',
    title: 'Interactive Engineering Sandboxes',
    note: 'Every Case Study includes a deterministic live simulator — try breaking AetherQ’s SQL policy or draining GridForge-AI’s SQLite WAL outbox.',
    section: 'originals',
    ctaLabel: 'Test AetherQ Sandbox',
    ctaAction: 'sandbox',
  },
  {
    id: 'footprint',
    step: '02 / 04',
    title: 'Cross-Border Fieldwork & Orbital Atlas',
    note: '3 engineering & operations roles spanning Grids Apps LLC (remote), Fracht Kenya (on-site Nairobi), and Jaipur / IIT national stages.',
    section: 'journey',
    ctaLabel: 'Launch 3D Satellite Dive',
    ctaAction: 'orbital',
  },
  {
    id: 'river',
    step: '03 / 04',
    title: 'River View — 13 Procedural WebGL2 Worlds',
    note: 'Watch the 60-second Executive Cut or step through Kartikay’s systems as an interactive 3D presentation.',
    section: 'moments',
    ctaLabel: 'Launch 60s 3D Cut',
    ctaAction: 'river',
  },
  {
    id: 'cv',
    step: '04 / 04',
    title: 'Curriculum Vitae & Direct Contact',
    note: 'Clean European-standard CV, verified credentials, and direct outreach — ready for SWE, Backend, and Applied AI teams.',
    section: 'story',
    ctaLabel: 'Open CV Viewer',
    ctaAction: 'resume',
  },
];
type SpeechResultEvent = Event & { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

const targets: Record<NavigationTarget, string> = {
  top: 'Home',
  about: 'Profile',
  journey: 'Experience',
  originals: 'Projects',
  picks: 'Highlights',
  skills: 'Skills',
  moments: 'Recognition & certifications',
  story: 'Résumé',
  contact: 'Contact',
};

const initialMessage: ChatMessage = {
  role: 'assistant',
  text: "Hi, I’m Mandy! I’m Kartikay’s portfolio friend. Ask me about his work, or tell me where you’d like to go and I’ll take you there.",
};

function getError(data: unknown, fallback: string): string {
  if (typeof data === 'object' && data !== null && 'error' in data && typeof data.error === 'string') return data.error;
  return fallback;
}

async function readResponse(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    if (response.status === 404 || contentType.includes('text/html')) {
      throw new Error('The AI endpoint is not available in this preview. Run the site with Vercel to enable AI.');
    }
    throw new Error('The server returned an unexpected response. Please try again.');
  }
  try {
    return await response.json();
  } catch {
    if (response.status === 404) {
      throw new Error('The AI endpoint is not available in this preview. Run the site with Vercel to enable AI.');
    }
    throw new Error('The server returned an unreadable response. Please try again.');
  }
}

function resolveRiverChapter(message: string, navTarget: NavigationTarget): string {
  const q = message.toLowerCase();
  if (/gridforge|energy|rust|tauri|wal|outbox|tata/.test(q)) return 'dominoes';
  if (/aetherq|rag|pgvector|sql/.test(q)) return 'aim';
  if (/nexus|fraud|shap/.test(q)) return 'lamp';
  if (/finandrome|lending|fineract|banking|shantanu/.test(q)) return 'futures';
  if (/codeambers|ide|grids apps/.test(q)) return 'loop';
  if (/mindineers|plugin|agent|os/.test(q)) return 'swarm';
  const map: Record<NavigationTarget, string> = {
    top: 'office',
    about: 'office',
    journey: 'boat',
    originals: 'swarm',
    picks: 'tower',
    skills: 'selectall',
    moments: 'calendar',
    story: 'questions',
    contact: 'questions',
  };
  return map[navTarget];
}

function buildLocalFallbackReply(message: string): AssistantResponse {
  const q = message.toLowerCase();
  if (/light mode|light theme|daylight/.test(q)) {
    return {
      reply: `Switching the portfolio to Light Mode (editorial daylight paper). You can switch themes anytime from the top bar or by asking me.`,
      navigateTo: null,
      openResume: false,
      setTheme: 'light',
      citations: ['contact'],
    };
  }
  if (/pikachu|gold theme/.test(q)) {
    return {
      reply: `Switching to the Pikachu Gold theme now.`,
      navigateTo: null,
      openResume: false,
      setTheme: 'pikachu',
    };
  }
  if (/dark mode|midnight|default theme/.test(q)) {
    return {
      reply: `Switching back to Midnight Lime (signature dark theme).`,
      navigateTo: null,
      openResume: false,
      setTheme: 'default',
    };
  }
  if (/satellite|orbital|globe|map|rajasthan|jaipur|geography|where/.test(q)) {
    return {
      reply: `Opening the 3D Orbital Satellite Footprint — diving from Low Earth Orbit into Rajasthan (Jaipur), IIT Roorkee & Bombay, Nairobi (Fracht Kenya), and the Gulf/European corridors.`,
      navigateTo: null,
      openResume: false,
      openOrbitalMap: true,
      citations: ['orbital', 'moments'],
    };
  }
  if (/60s|executive cut|river view|3d story|video mode/.test(q)) {
    return {
      reply: `Launching River View — Kartikay’s 13-world WebGL2 interactive story engine.`,
      navigateTo: null,
      openResume: false,
      launchRiver: /60|cut|exec/.test(q) ? 'execCut' : 'office',
      citations: ['river60'],
    };
  }
  if (/resume|cv|pdf|hire|recruit/.test(q)) {
    return {
      reply: `Kartikay Srivastava is a Software Engineer (B.Tech CSE — AI & ML, Class of 2027) with 3 cross-border roles (Grids Apps LLC, Fracht Kenya, Samatrix) and 6 verifiable systems. Opening his Curriculum Vitae now — you can also try the Role Match tab to map any Job Description directly to his verified proof.`,
      navigateTo: 'story',
      openResume: true,
      citations: ['resume', 'gridforge', 'aetherq'],
    };
  }
  if (/gridforge|energy|rust|tauri|wal|outbox|edge/.test(q)) {
    return {
      reply: `GridForge-AI is Kartikay’s edge-first energy intelligence prototype (React/Tauri, Rust supervisor, Python/FastAPI) featuring a 14-stage human-authorized evidence chain, SQLite WAL offline outbox, 3,995 simulated telemetry rows, and 236 passing local tests.`,
      navigateTo: 'originals',
      openProject: /open|test|sandbox|show|inspect|demo/.test(q) ? 'gridforge' : null,
      openResume: false,
      citations: ['gridforge', 'orbital'],
    };
  }
  if (/aetherq|rag|pgvector|sql|injection|guardrail/.test(q)) {
    return {
      reply: `AetherQ pairs pgvector semantic RAG with a defense-in-depth SQL policy (AST-parsed allow-listed SELECTs, read-only Postgres role, row/time caps, and Supabase RLS). Opening the live guardrail workbench lets you test adversarial SQL directly.`,
      navigateTo: 'originals',
      openProject: /open|test|sandbox|show|inspect|block|sql/.test(q) ? 'aetherq' : null,
      openResume: false,
      citations: ['aetherq', 'resume'],
    };
  }
  if (/nexus|fraud|shap|ml|machine learning/.test(q)) {
    return {
      reply: `Nexus Fraud Intelligence evaluates classical ML models with SHAP per-transaction explanations — reaching 0.88 F1, 90% precision, and 86% recall across 85,443 test transactions (148 fraud cases, 0.17% base rate).`,
      navigateTo: 'originals',
      openProject: /open|test|sandbox|show|inspect/.test(q) ? 'nexus' : null,
      openResume: false,
      citations: ['nexus', 'resume'],
    };
  }
  if (/mindineers|plugin|agent|os/.test(q)) {
    return {
      reply: `MindineersOS is an open-source TypeScript/Bun/Hono/Drizzle agent runtime uniting 150+ plugins & model providers under typed extension contracts (actions, providers, services, routes, events).`,
      navigateTo: 'originals',
      openProject: /open|test|sandbox|show|inspect/.test(q) ? 'mindineers' : null,
      openResume: false,
      citations: ['mindineers', 'aetherq'],
    };
  }
  if (/finandrome|lending|fineract|banking/.test(q)) {
    return {
      reply: `Finandrome AI is a 6-role human-authorized lending platform prototype built with Angular, Java, and Apache Fineract.`,
      navigateTo: 'originals',
      openProject: /open|test|sandbox|show|inspect/.test(q) ? 'finandrome' : null,
      openResume: false,
      citations: ['finandrome', 'orbital'],
    };
  }
  if (/codeambers|ide|monaco|collab/.test(q)) {
    return {
      reply: `CodeAmbers is Kartikay’s collaborative cloud IDE prototype combining React, Monaco Editor, WebSockets, and containerized execution workflows.`,
      navigateTo: 'originals',
      openProject: /open|test|sandbox|show|inspect/.test(q) ? 'codeambers' : null,
      openResume: false,
      citations: ['codeambers'],
    };
  }
  if (/kenya|fracht|nairobi|intern|experience|grids|samatrix/.test(q)) {
    return {
      reply: `Kartikay has 3 roles: Software Engineer Intern at Grids Apps LLC (React/Node/REST APIs), Commercial Apprentice on-site at Fracht Kenya in Nairobi (auditing international logistics workflows), and Data Analytics Intern at Samatrix (Python/Pandas over 10,000+ rows).`,
      navigateTo: 'journey',
      openResume: false,
      citations: ['orbital', 'moments', 'resume'],
    };
  }
  if (/amit|shantanu|sanjeev|photo|moment|award|roorkee|bombay|nec|summit|tata/.test(q)) {
    return {
      reply: `Kartikay won 1st Place at E-Cell IIT Bombay’s NEC 2024, placed Top 4 at IIT Roorkee’s BitByBit 48h Hackathon, spoke on stage at Rising Rajasthan, and captured fieldwork moments across Jaipur, Nairobi, and encounters with Amit Jain, Shantanu Naidu, and Sanjeev Kapoor.`,
      navigateTo: 'moments',
      openResume: false,
      citations: ['moments', 'orbital'],
    };
  }
  if (/skill|stack|python|typescript|react|node/.test(q)) {
    return {
      reply: `Kartikay works across 33 evidenced skills in 6 groups: Python, TypeScript, Java, C++, SQL, React, Next.js, Node.js, Express, FastAPI, PostgreSQL, Supabase, pgvector, Rust/Tauri, Docker, and core CS fundamentals.`,
      navigateTo: 'skills',
      openResume: false,
      citations: ['gridforge', 'aetherq', 'resume'],
    };
  }
  if (/contact|email|linkedin|github/.test(q)) {
    return {
      reply: `You can reach Kartikay directly at ${profile.email} or via LinkedIn and GitHub. Taking you to the Contact section now.`,
      navigateTo: 'contact',
      openResume: false,
      citations: ['contact', 'resume'],
    };
  }
  return {
    reply: `Kartikay builds full-stack systems, backend services, and bounded AI (MindineersOS, GridForge-AI, AetherQ, Nexus Fraud ML, Finandrome AI, CodeAmbers) with 3 cross-border roles. Try asking me to open AetherQ’s SQL sandbox, launch the 3D Orbital Map, switch themes, or paste a JD into the Role Match tab!`,
    navigateTo: null,
    openResume: false,
    citations: ['gridforge', 'aetherq', 'orbital'],
  };
}

export default function AssistantHub({
  onNavigate,
  onOpenResume,
  onOpenProject,
  onOpenOrbitalMap,
  onLaunchRiver,
  onSwitchTheme,
  mode = 'portfolio',
  onJumpChapter,
  onRiverAction,
}: {
  onNavigate: (target: NavigationTarget) => void;
  onOpenResume: () => void;
  onOpenProject?: (projectId: string) => void;
  onOpenOrbitalMap?: () => void;
  onLaunchRiver?: (chapterOrExec?: string) => void;
  onSwitchTheme?: (theme: PortfolioThemeId) => void;
  mode?: 'portfolio' | 'river';
  onJumpChapter?: (sceneId: string) => void;
  onRiverAction?: (action: 'video' | 'execCut' | 'moments' | 'dossier' | 'portfolio') => void;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [view, setView] = useState<'assistant' | 'match' | 'analyzer'>('assistant');
  const [persona, setPersonaState] = useState<MandyPersona>(readStoredMandyPersona);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [tourIdx, setTourIdx] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    mode === 'river'
      ? {
          role: 'assistant',
          text: "Hi, I’m Mandy — your 3D guide inside River View! Ask me about Kartikay’s systems, jump to any 3D chapter, launch the 60s Executive Cut, or open his real-world photo stories.",
          citations: ['river60', 'moments', 'resume'],
        }
      : {
          ...initialMessage,
          citations: ['gridforge', 'aetherq', 'orbital'],
        },
  ]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [recording, setRecording] = useState(false);
  const [voiceError, setVoiceError] = useState('');
  const recognition = useRef<SpeechRecognitionLike | null>(null);
  const feed = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const triggerButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  useScrollLock(open);

  // Keep Mandy's 3D finish synced if changed from Orbital Map or another tab/mode
  useEffect(() => {
    const onPersonaSync = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === 'core' || detail === 'jaipur' || detail === 'gulf') {
        setPersonaState(detail);
      }
    };
    window.addEventListener('kartikay:mandy-persona', onPersonaSync);
    return () => window.removeEventListener('kartikay:mandy-persona', onPersonaSync);
  }, []);

  // Close Guided Tour on Escape cleanly
  useEffect(() => {
    if (tourIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTourIdx(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tourIdx]);

  function changePersona(next: MandyPersona) {
    setPersonaState(next);
    setMandyPersona(next);
  }

  function handleCitationClick(id: CitationId) {
    setOpen(false);
    if (id === 'resume') {
      onOpenResume();
      return;
    }
    if (id === 'orbital') {
      if (onOpenOrbitalMap) onOpenOrbitalMap();
      else onNavigate('journey');
      return;
    }
    if (id === 'moments') {
      if (mode === 'river' && onRiverAction) onRiverAction('moments');
      else onNavigate('moments');
      return;
    }
    if (id === 'river60') {
      if (mode === 'river' && onRiverAction) onRiverAction('execCut');
      else if (onLaunchRiver) onLaunchRiver('execCut');
      return;
    }
    if (id === 'contact') {
      if (mode === 'river' && onJumpChapter) onJumpChapter('questions');
      else onNavigate('contact');
      return;
    }
    if (projects.some((p) => p.id === id)) {
      if (onOpenProject) {
        onOpenProject(id);
      } else if (mode === 'river' && onJumpChapter) {
        onJumpChapter(resolveRiverChapter(id, 'originals'));
      } else {
        onNavigate('originals');
      }
    }
  }

  function executeAgentActions(result: AssistantResponse, userMessage: string) {
    if (result.setTheme) {
      if (onSwitchTheme) {
        onSwitchTheme(result.setTheme);
      } else {
        try {
          window.localStorage.setItem('kartikay-color-theme', result.setTheme);
        } catch {
          /* ignore */
        }
        window.dispatchEvent(new CustomEvent('kartikay:theme-change', { detail: result.setTheme }));
      }
    }

    if (result.openOrbitalMap && onOpenOrbitalMap) {
      window.setTimeout(() => {
        setOpen(false);
        onOpenOrbitalMap();
      }, 550);
      return;
    }

    if (result.launchRiver) {
      window.setTimeout(() => {
        setOpen(false);
        if (mode === 'river') {
          if (result.launchRiver === 'execCut' && onRiverAction) onRiverAction('execCut');
          else if (onJumpChapter && result.launchRiver !== 'execCut') onJumpChapter(result.launchRiver!);
        } else if (onLaunchRiver) {
          onLaunchRiver(result.launchRiver!);
        }
      }, 550);
      return;
    }

    if (result.openProject && onOpenProject) {
      window.setTimeout(() => {
        setOpen(false);
        onOpenProject(result.openProject!);
      }, 600);
      return;
    }

    if (result.openResume) {
      window.setTimeout(() => {
        setOpen(false);
        onOpenResume();
      }, 600);
      return;
    }

    if (result.navigateTo && result.navigateTo in targets) {
      window.setTimeout(() => {
        setOpen(false);
        if (mode === 'river' && onJumpChapter) {
          onJumpChapter(resolveRiverChapter(userMessage, result.navigateTo!));
        } else {
          onNavigate(result.navigateTo!);
        }
      }, 650);
    }
  }

  function buildFollowUpMailto() {
    const userTopics = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.text.trim())
      .slice(-3);
    const subject = encodeURIComponent('Engineering Opportunity / Portfolio Follow-Up — Kartikay Srivastava');
    const topicLines = userTopics.length
      ? `We just explored your portfolio with Mandy (specifically: ${userTopics.join('; ')}).`
      : 'I just explored your engineering portfolio and interactive systems.';
    const body = encodeURIComponent(
      `Hi Kartikay,\n\n${topicLines}\n\nI would love to connect regarding an engineering / applied AI opportunity.\n\nBest regards,`,
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  function startGuidedTour() {
    setOpen(false);
    setTourIdx(0);
    onNavigate(TOUR_STOPS[0].section);
  }

  function stepTour(nextIndex: number) {
    if (nextIndex >= TOUR_STOPS.length) {
      setTourIdx(null);
      return;
    }
    setTourIdx(nextIndex);
    onNavigate(TOUR_STOPS[nextIndex].section);
  }

  useEffect(() => {
    feed.current?.scrollTo({ top: feed.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy, view]);

  useEffect(() => {
    if (!open) {
      recognition.current?.stop();
      window.speechSynthesis?.cancel();
      if (wasOpen.current) {
        wasOpen.current = false;
        triggerButton.current?.focus({ preventScroll: true });
      }
      return;
    }
    wasOpen.current = true;
    window.requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = panel.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = question.trim();
    if (!message || busy) return;

    setQuestion('');
    setError('');
    setMessages((current) => [...current, { role: 'user', text: message }]);
    setBusy(true);

    const recentHistory = messages.slice(-6).map((m) => ({ role: m.role, text: m.text }));
    const activeContext = mode === 'river' ? 'Currently inside 3D River View' : 'Currently inside Full Portfolio';

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: recentHistory, activeContext }),
      });
      const data = await readResponse(response);
      if (!response.ok) throw new Error(getError(data, 'The assistant could not answer. Please try again.'));
      if (
        typeof data !== 'object' ||
        data === null ||
        !('reply' in data) ||
        typeof data.reply !== 'string' ||
        !('navigateTo' in data) ||
        !('openResume' in data) ||
        (data.navigateTo !== null && (typeof data.navigateTo !== 'string' || !(data.navigateTo in targets))) ||
        typeof data.openResume !== 'boolean'
      ) {
        throw new Error('The assistant returned an invalid response. Please try again.');
      }
      const result = data as AssistantResponse;
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: result.reply, citations: result.citations },
      ]);
      if (autoSpeak) speak(result.reply);
      executeAgentActions(result, message);
    } catch {
      // Graceful offline / local-preview portfolio intelligence fallback so Mandy always responds helpfully
      const fallback = buildLocalFallbackReply(message);
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: fallback.reply, citations: fallback.citations },
      ]);
      if (autoSpeak) speak(fallback.reply);
      executeAgentActions(fallback, message);
    } finally {
      setBusy(false);
    }
  }

  function startVoiceInput() {
    const speechWindow = window as SpeechWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError('Speech input is not available in this browser. You can still type your question.');
      return;
    }

    setVoiceError('');
    const current = new SpeechRecognition();
    current.lang = 'en-US';
    current.interimResults = false;
    current.onresult = (event) => {
      const transcript = Array.from(event.results).map((result) => result[0]?.transcript ?? '').join(' ').trim();
      if (transcript) setQuestion((value) => `${value}${value ? ' ' : ''}${transcript}`);
    };
    current.onerror = () => setVoiceError('Speech input stopped. Please try again or type your question.');
    current.onend = () => {
      setRecording(false);
      recognition.current = null;
    };
    recognition.current = current;
    setRecording(true);
    try {
      current.start();
    } catch {
      setRecording(false);
      recognition.current = null;
      setVoiceError('Could not start speech input. Please try again.');
    }
  }

  function speak(text: string) {
    if (!window.speechSynthesis) {
      setVoiceError('Text-to-speech is not available in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  }

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close portfolio guide"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[129] bg-black/60 backdrop-blur-[2px] transition-opacity"
        />
      )}
      {/* Opt-In Mandy Guided Tour Banner (docked cleanly unless explicitly started) */}
      {tourIdx !== null && mode === 'portfolio' && (
        <aside
          aria-label="Mandy guided portfolio tour"
          className="dark-canvas fixed bottom-5 left-1/2 z-[142] w-[min(94vw,560px)] -translate-x-1/2 rounded-2xl border border-accent/35 bg-[#0c1018]/96 p-4 text-bone shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
        >
          <div className="flex items-start gap-3">
            <span className="shrink-0">
              <Mandy3DAvatar size={50} mood="guiding" persona={persona} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  Guided Tour · {TOUR_STOPS[tourIdx].step}
                </span>
                <button
                  type="button"
                  onClick={() => setTourIdx(null)}
                  className="text-xs text-mist hover:text-bone"
                  aria-label="Exit guided tour"
                >
                  ✕ Exit
                </button>
              </div>
              <h3 className="mt-0.5 text-sm font-semibold text-white">{TOUR_STOPS[tourIdx].title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-mist">{TOUR_STOPS[tourIdx].note}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const act = TOUR_STOPS[tourIdx].ctaAction;
                    setTourIdx(null);
                    if (act === 'sandbox' && onOpenProject) onOpenProject('aetherq');
                    else if (act === 'orbital' && onOpenOrbitalMap) onOpenOrbitalMap();
                    else if (act === 'river' && onLaunchRiver) onLaunchRiver('execCut');
                    else if (act === 'resume') onOpenResume();
                  }}
                  className="rounded-lg bg-accent px-3 py-1.5 text-[11px] font-bold text-ink transition hover:bg-accent-2"
                >
                  {TOUR_STOPS[tourIdx].ctaLabel} ↗
                </button>
                <button
                  type="button"
                  onClick={() => stepTour(tourIdx + 1)}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-bone transition hover:border-white/30"
                >
                  {tourIdx < TOUR_STOPS.length - 1 ? 'Next Stop →' : 'Finish Tour ✓'}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      <div className={`dark-canvas fixed z-[130] ${open ? 'inset-x-0 bottom-0 sm:inset-auto sm:bottom-7 sm:right-7' : mode === 'river' ? 'bottom-[74px] right-4 sm:bottom-[76px] sm:right-6' : 'bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-7 sm:right-7'}`}>
        {open && (
        <section
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={view === 'assistant' ? 'Portfolio AI navigator' : view === 'match' ? 'Role-fit evidence matcher' : 'Résumé analyzer'}
          className="glass flex h-[min(88dvh,760px)] max-h-[calc(100dvh-env(safe-area-inset-top)-8px)] w-full flex-col overflow-hidden rounded-t-[26px] border border-white/15 bg-[#111115]/[0.98] pb-[env(safe-area-inset-bottom)] shadow-[0_28px_90px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:mb-3 sm:h-[min(80dvh,740px)] sm:max-h-[min(80dvh,740px)] sm:w-[min(94vw,452px)] sm:rounded-[26px] sm:pb-0"
        >
          <header className="px-4 pb-3.5 pt-4 sm:px-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-[16px] bg-white/[0.04] ring-1 ring-white/10" aria-hidden>
                  <Mandy3DAvatar
                    size={52}
                    variant={mode === 'river' ? 'river' : 'auto'}
                    persona={persona}
                    mood={busy ? 'thinking' : recording ? 'listening' : 'idle'}
                  />
                </span>
                <div>
                  <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${mode === 'river' ? 'text-[#38bdf8]' : 'text-accent'}`}>
                    Mandy 3D · {mode === 'river' ? 'River View Co-Pilot' : 'Agentic Portfolio Co-Pilot'}
                  </p>
                  <h2 className="mt-0.5 text-base font-semibold tracking-tight text-bone">
                    {view === 'assistant'
                      ? 'What should we explore?'
                      : view === 'match'
                        ? 'Match Role / Job Description'
                        : 'Review a résumé'}
                  </h2>
                </div>
              </div>
              <button ref={closeButton} type="button" onClick={() => setOpen(false)} aria-label="Close AI panel" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-mist transition hover:bg-white/10 hover:text-bone">
                ✕
              </button>
            </div>

            {/* Subtle Architectural 3D Finish Switcher + Voice-Back Toggle */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/35 p-0.5" role="group" aria-label="Mandy 3D avatar finish">
                {(['core', 'jaipur', 'gulf'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={persona === p}
                    onClick={() => changePersona(p)}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                      persona === p ? 'bg-white/15 text-bone' : 'text-smoke hover:text-mist'
                    }`}
                  >
                    {p === 'core' ? 'Core' : p === 'jaipur' ? 'Jaipur' : 'Gulf'}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                {mode === 'portfolio' && (
                  <button
                    type="button"
                    onClick={startGuidedTour}
                    className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent transition hover:bg-accent/20"
                  >
                    ✦ Guided Tour
                  </button>
                )}
                <button
                  type="button"
                  aria-pressed={autoSpeak}
                  onClick={() => setAutoSpeak((v) => !v)}
                  title="Toggle spoken voice replies"
                  className={`rounded-full border px-2 py-1 font-mono text-[10px] transition ${
                    autoSpeak
                      ? 'border-accent/45 bg-accent/15 text-accent'
                      : 'border-white/10 bg-white/[0.03] text-smoke hover:text-mist'
                  }`}
                >
                  {autoSpeak ? '🔊 TTS' : '🔇 TTS'}
                </button>
              </div>
            </div>

            <div role="group" aria-label="AI tools" className="mt-3 grid grid-cols-3 gap-1 rounded-[14px] bg-black/35 p-1">
              <button
                type="button"
                aria-pressed={view === 'assistant'}
                onClick={() => { setView('assistant'); setError(''); }}
                className={`min-h-9 rounded-[10px] px-2 text-[11px] font-semibold transition ${view === 'assistant' ? 'bg-white/[0.12] text-bone shadow-sm' : 'text-mist hover:text-bone'}`}
              >
                Ask Mandy
              </button>
              <button
                type="button"
                aria-pressed={view === 'match'}
                onClick={() => { setView('match'); setError(''); }}
                className={`min-h-9 rounded-[10px] px-2 text-[11px] font-semibold transition ${view === 'match' ? 'bg-white/[0.12] text-bone shadow-sm' : 'text-mist hover:text-bone'}`}
              >
                Role Match
              </button>
              <button
                type="button"
                aria-pressed={view === 'analyzer'}
                onClick={() => { setView('analyzer'); setError(''); }}
                className={`min-h-9 rounded-[10px] px-2 text-[11px] font-semibold transition ${view === 'analyzer' ? 'bg-white/[0.12] text-bone shadow-sm' : 'text-mist hover:text-bone'}`}
              >
                CV Review
              </button>
            </div>
          </header>

          {view === 'assistant' ? (
            <>
              <div ref={feed} className="min-h-40 flex-1 space-y-3 overflow-y-auto border-y border-white/[0.07] bg-black/10 px-4 py-4 sm:px-5" aria-live="polite">
                {messages.map((message, index) => (
                  <article key={`${message.role}-${index}`} className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === 'user' ? 'ml-auto rounded-br-md bg-accent/15 text-bone ring-1 ring-accent/10' : 'rounded-bl-md bg-white/[0.055] text-bone ring-1 ring-white/[0.05]'}`}>
                    <p className="whitespace-pre-wrap">{message.text}</p>
                    {message.role === 'assistant' && message.citations && message.citations.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {message.citations.map((cid) => (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => handleCitationClick(cid)}
                            className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10.5px] font-semibold text-accent-2 transition hover:border-accent hover:bg-accent/20"
                          >
                            {CITATION_LABELS[cid]}
                          </button>
                        ))}
                      </div>
                    )}
                    {message.role === 'assistant' && index > 0 && (
                      <button type="button" onClick={() => speak(message.text)} className="mt-2 min-h-8 text-[11px] font-semibold text-mist hover:text-accent">
                        <span aria-hidden>◖</span> Read aloud
                      </button>
                    )}
                  </article>
                ))}
                {busy && <p className="rounded-2xl rounded-bl-md bg-white/[0.055] px-4 py-3 text-sm text-mist" role="status">Thinking…</p>}
              </div>
              <div className="px-4 pb-3.5 pt-3 sm:px-5">
                <div className="mb-2 flex items-center justify-between px-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-smoke">Quick Actions</p>
                  {messages.some((m) => m.role === 'user') && (
                    <a
                      href={buildFollowUpMailto()}
                      className="font-mono text-[10px] font-semibold text-accent hover:text-accent-2"
                    >
                      ✉ Draft Follow-Up Email ↗
                    </a>
                  )}
                </div>
                <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                  {mode === 'river' && onRiverAction ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onRiverAction('execCut');
                        }}
                        className="min-h-9 shrink-0 rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/15 px-3 text-[11px] font-semibold text-[#7dd3fc] transition hover:bg-[#38bdf8]/25"
                      >
                        ⚡ 60s Video Cut
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onRiverAction('moments');
                        }}
                        className="min-h-9 shrink-0 rounded-full border border-white/15 bg-white/[0.05] px-3 text-[11px] font-semibold text-bone transition hover:border-[#38bdf8]/45"
                      >
                        ◈ 8 Photo Stories
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onRiverAction('dossier');
                        }}
                        className="min-h-9 shrink-0 rounded-full border border-white/15 bg-white/[0.05] px-3 text-[11px] font-semibold text-mist transition hover:text-bone"
                      >
                        ✦ Live Sandboxes
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onRiverAction('portfolio');
                        }}
                        className="min-h-9 shrink-0 rounded-full border border-white/15 bg-white/[0.05] px-3 text-[11px] font-semibold text-mist transition hover:text-bone"
                      >
                        Full Portfolio ↗
                      </button>
                    </>
                  ) : (
                    <>
                      {onOpenOrbitalMap && (
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            onOpenOrbitalMap();
                          }}
                          className="min-h-9 shrink-0 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/12 px-3 text-[11px] font-semibold text-[#7dd3fc] transition hover:bg-[#38bdf8]/22"
                        >
                          🛰 3D Satellite Map
                        </button>
                      )}
                      {(['originals', 'moments', 'story'] as const).map((target) => (
                        <button key={target} type="button" onClick={() => { setOpen(false); onNavigate(target); }} className="min-h-9 shrink-0 rounded-full border border-white/10 bg-white/[0.035] px-3 text-[11px] font-semibold text-mist transition hover:border-accent/25 hover:bg-accent/[0.06] hover:text-bone">
                          {targets[target]}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          if (onLaunchRiver) {
                            onLaunchRiver('execCut');
                          } else {
                            const qs = new URLSearchParams(window.location.search);
                            qs.set('mode', 'river');
                            window.location.assign(`${window.location.pathname}?${qs.toString()}`);
                          }
                        }}
                        className="min-h-9 shrink-0 rounded-full border border-accent/35 bg-accent/10 px-3 text-[11px] font-semibold text-accent transition hover:bg-accent/20"
                      >
                        ▶ 3D River View
                      </button>
                    </>
                  )}
                </div>
                <form onSubmit={sendMessage} className="flex items-end gap-2">
                  <label className="sr-only" htmlFor="portfolio-ai-question">Ask Mandy about the portfolio</label>
                  <textarea
                    id="portfolio-ai-question"
                    rows={2}
                    maxLength={1200}
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="Try: “Open AetherQ’s SQL sandbox” or “Show Rajasthan satellite map”…"
                    className="min-h-12 min-w-0 flex-1 resize-none rounded-[16px] border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-bone outline-none placeholder:text-smoke focus:border-accent/50"
                  />
                  <button type="button" onClick={recording ? () => recognition.current?.stop() : startVoiceInput} aria-label={recording ? 'Stop speech input' : 'Start speech input'} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border text-lg transition ${recording ? 'border-red-400/40 bg-red-400/10 text-red-300' : 'border-white/10 bg-white/[0.045] text-bone hover:bg-white/10'}`}>
                    {recording ? (
                      '■'
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <rect x="9" y="3" width="6" height="12" rx="3" />
                        <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8" />
                      </svg>
                    )}
                  </button>
                  <button type="submit" disabled={!question.trim() || busy} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-accent text-lg font-bold text-ink transition hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-40">
                    ↑
                  </button>
                </form>
                <p className="mt-2 px-1 font-mono text-[9.5px] text-smoke">
                  Grounded in verified portfolio records · Zero chat history stored
                </p>
                {voiceError && <p className="mt-1.5 text-xs text-amber-200" role="status">{voiceError}</p>}
                {error && <p className="mt-1.5 text-xs text-red-300" role="alert">{error}</p>}
              </div>
            </>
          ) : view === 'match' ? (
            <MandyRoleMatcher
              onOpenProject={
                onOpenProject
                  ? (pid) => {
                      setOpen(false);
                      onOpenProject(pid);
                    }
                  : undefined
              }
            />
          ) : (
            <ResumeAnalyzer />
          )}
        </section>
      )}

      <button
        ref={triggerButton}
        type="button"
        onClick={() => setOpen((value) => !value)}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        aria-expanded={open}
        aria-label={open ? 'Close Mandy' : 'Ask Mandy, the floating 3D AI portfolio guide'}
        tabIndex={open ? -1 : undefined}
        className={`group relative ml-auto flex flex-col items-center border-0 bg-transparent p-0 text-center focus-visible:outline-none ${open ? 'hidden' : ''}`}
      >
        {/* Floating hover greeting bubble */}
        <span
          className={`pointer-events-none mb-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 ${
            mode === 'river'
              ? 'border-[#38bdf8]/40 bg-[#08101c]/90 text-[#e6f6ff]'
              : 'border-white/15 bg-[#11131a]/92 text-bone'
          } ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-90 sm:opacity-85'}`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: mode === 'river' ? '#38bdf8' : 'var(--color-accent)' }}
          />
          <span>Ask Mandy</span>
          <span className="text-[10px] opacity-60">3D AI</span>
        </span>

        {/* Free-floating 3D volumetric Mandy avatar */}
        <span className="relative block transition-transform duration-300 group-hover:scale-110">
          <Mandy3DAvatar
            size={mode === 'river' ? 74 : 84}
            variant={mode === 'river' ? 'river' : 'auto'}
            persona={persona}
            mood={tourIdx !== null ? 'guiding' : hovered ? 'hover' : 'idle'}
          />
        </span>
      </button>
      </div>
    </>
  );
}

function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [perspective, setPerspective] = useState('Recruiter');
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [report, setReport] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reportRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [report]);

  async function analyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || busy) return;
    setError('');
    setReport('');

    if (file.size > 5 * 1024 * 1024) {
      setError('Choose a PDF smaller than 5 MB.');
      return;
    }
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Choose a PDF file.');
      return;
    }

    // Verify authentic PDF magic header (%PDF-) before touching network or storage
    const fileBytes = new Uint8Array(await file.arrayBuffer());
    const isPdfSignature =
      fileBytes.length >= 5 &&
      fileBytes[0] === 0x25 &&
      fileBytes[1] === 0x50 &&
      fileBytes[2] === 0x44 &&
      fileBytes[3] === 0x46 &&
      fileBytes[4] === 0x2d;
    if (!isPdfSignature) {
      setError('This file does not appear to be a valid PDF document.');
      return;
    }

    setBusy(true);
    let pdf: import('pdfjs-dist').PDFDocumentProxy | undefined;
    let sessionToken = '';
    try {
      const pdfjs = await import('pdfjs-dist');
      const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      pdf = await pdfjs.getDocument({ data: fileBytes }).promise;

      const pages: string[] = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        pages.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
      }
      let resumeText = pages.join('\n').trim().slice(0, 16_000);
      const needsOcr = resumeText.length < 80;
      if (needsOcr && pdf.numPages > 8) {
        setError('Scanned-PDF OCR supports up to 8 pages. Please use a shorter PDF or an accessible text-based résumé.');
        return;
      }

      const sessionResponse = await fetch('/api/resume-upload', { method: 'POST' });
      const sessionData = await readResponse(sessionResponse);
      if (!sessionResponse.ok) throw new Error(getError(sessionData, 'Could not start secure résumé processing.'));
      if (
        typeof sessionData !== 'object' ||
        sessionData === null ||
        !('sessionToken' in sessionData) ||
        typeof sessionData.sessionToken !== 'string' ||
        !('signedURL' in sessionData) ||
        typeof sessionData.signedURL !== 'string'
      ) {
        throw new Error('Secure résumé storage returned an invalid response.');
      }
      sessionToken = sessionData.sessionToken;
      const uploadResponse = await fetch(sessionData.signedURL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/pdf', 'x-upsert': 'false' },
        body: file,
      });
      if (!uploadResponse.ok) throw new Error('The résumé could not be uploaded to private temporary storage.');

      if (needsOcr) {
        const scannedPages: string[] = [];
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: Math.min(1.5, 1400 / baseViewport.width) });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          const context = canvas.getContext('2d');
          if (!context) throw new Error('This browser could not prepare a PDF page for OCR.');
          await page.render({ canvasContext: context, viewport }).promise;
          const image = canvas.toDataURL('image/jpeg', 0.72).split(',')[1] ?? '';
          canvas.width = 0;
          canvas.height = 0;
          const ocrResponse = await fetch('/api/resume-ocr', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
            body: JSON.stringify({ image, pageNumber }),
          });
          const ocrData = await readResponse(ocrResponse);
          if (!ocrResponse.ok) throw new Error(getError(ocrData, `OCR could not read page ${pageNumber}.`));
          if (typeof ocrData !== 'object' || ocrData === null || !('text' in ocrData) || typeof ocrData.text !== 'string') {
            throw new Error('The OCR service returned an invalid response.');
          }
          scannedPages.push(ocrData.text);
          resumeText = scannedPages.join('\n').trim().slice(0, 16_000);
        }
      }
      if (resumeText.length < 80) {
        throw new Error('Not enough readable text was found in this PDF to review.');
      }

      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({ resumeText, perspective, targetRole }),
      });
      const data = await readResponse(response);
      if (!response.ok) throw new Error(getError(data, 'Résumé analysis failed. Please try again.'));
      if (typeof data !== 'object' || data === null || !('report' in data) || typeof data.report !== 'string') {
        throw new Error('The analyzer returned an invalid response. Please try again.');
      }
      setReport(data.report);
      sessionToken = '';
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Résumé analysis failed. Please try again.');
    } finally {
      await pdf?.destroy();
      if (sessionToken) {
        try {
          const cleanup = await fetch('/api/delete-resume', {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${sessionToken}` },
            keepalive: true,
          });
          if (!cleanup.ok) {
            const cleanupData = await readResponse(cleanup);
            setError((current) => `${current ? `${current} ` : ''}${getError(cleanupData, 'Temporary résumé deletion could not be confirmed. Please retry or contact the site owner.')}`);
          }
        } catch {
          setError((current) => `${current ? `${current} ` : ''}Temporary résumé deletion could not be confirmed. Please retry or contact the site owner.`);
        }
      }
      setBusy(false);
    }
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
      <form onSubmit={analyze} className="space-y-4">
        <p className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs leading-relaxed text-mist">
          Your PDF is placed in a private Supabase bucket only while it is being processed, then deleted. Selectable text is extracted in your browser; scanned pages use Hugging Face OCR. Extracted text is sent to Groq for review and is not stored. Provider data handling applies, so avoid sensitive personal information.
        </p>

        <div>
          <label htmlFor="resume-file" className="mb-1.5 block text-xs font-semibold text-bone">Résumé PDF · max 5 MB</label>
          <input
            id="resume-file"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(event) => { setFile(event.target.files?.[0] ?? null); setReport(''); setError(''); }}
            className="block min-h-12 w-full rounded-xl border border-white/15 bg-black/30 p-2 text-xs text-mist file:mr-3 file:min-h-8 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:text-xs file:font-semibold file:text-bone"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-bone">
            Reviewer perspective
            <select value={perspective} onChange={(event) => setPerspective(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#17171c] px-3 text-sm text-bone">
              <option>Recruiter</option>
              <option>Engineering manager</option>
              <option>ATS-style review</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-bone">
            Target role
            <input value={targetRole} onChange={(event) => setTargetRole(event.target.value)} maxLength={120} required className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-black/30 px-3 text-sm text-bone" />
          </label>
        </div>

        <button type="submit" disabled={!file || busy} className="min-h-11 w-full rounded-xl bg-accent px-4 text-sm font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40">
          {busy ? 'Reading and reviewing…' : 'Analyze résumé'}
        </button>
      </form>

      {error && <p className="mt-4 rounded-lg border border-red-300/20 bg-red-300/5 p-3 text-xs leading-relaxed text-red-200" role="alert">{error}</p>}
      {report && (
        <div ref={reportRef} className="mt-4 rounded-xl border border-white/10 bg-black/25 p-4">
          <h3 className="mb-3 text-sm font-bold text-accent">Advisory review · not a hiring decision</h3>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-bone">{report}</pre>
        </div>
      )}
    </div>
  );
}
