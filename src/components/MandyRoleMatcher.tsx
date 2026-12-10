import { useState, type FormEvent } from 'react';
import { projects } from '../data/portfolio';

type EvidenceItem = {
  requirement: string;
  proof: string;
  projectId: string | null;
};

type RoleMatchReport = {
  fitBand: string;
  summary: string;
  directEvidence: EvidenceItem[];
  transferableFoundations: string[];
  honestGaps: string[];
  recommendedDeepDives: string[];
};

const ROLE_PRESETS = [
  {
    label: 'Backend / Systems',
    title: 'Software Engineer — Backend & Distributed Systems',
    jd: 'Looking for an engineer comfortable with Python/TypeScript/Rust backend services, PostgreSQL, reliable data pipelines, offline-resilient state handling, automated testing, and clean REST API design.',
  },
  {
    label: 'Applied AI / ML',
    title: 'Applied AI / Machine Learning Engineer',
    jd: 'Seeking an engineer who builds bounded RAG systems with pgvector, explainable classical ML pipelines (Scikit-learn/SHAP), structured evaluation harnesses, and defense-in-depth guardrails against prompt injection.',
  },
  {
    label: 'Full-Stack SWE',
    title: 'Full-Stack Software Engineer (Product & Platforms)',
    jd: 'Build interactive TypeScript/React/Next.js applications backed by Node.js/FastAPI services, relational schemas, clean UI architecture, and cross-functional shipping velocity.',
  },
];

function buildLocalRoleMatch(roleTitle: string, jd: string): RoleMatchReport {
  const q = `${roleTitle} ${jd}`.toLowerCase();
  const evidence: EvidenceItem[] = [];
  const dives: string[] = [];

  if (/ai|ml|rag|llm|pgvector|shap|fraud|agent|nlp|model/.test(q)) {
    evidence.push({
      requirement: 'Bounded Applied AI & RAG Governance',
      proof: 'AetherQ combines pgvector semantic RAG with AST-parsed allow-listed read-only SQL, row/time caps, and Supabase RLS.',
      projectId: 'aetherq',
    });
    evidence.push({
      requirement: 'Explainable ML & Imbalanced Evaluation',
      proof: 'Nexus Fraud Intelligence achieved 0.88 F1 and 90% precision across 85,443 test transactions (0.17% base rate) with per-transaction SHAP explanations.',
      projectId: 'nexus',
    });
    dives.push('aetherq', 'nexus', 'mindineers');
  }

  if (/backend|rust|system|distributed|offline|sqlite|api|fastapi|postgres|data|pipeline|energy|edge/.test(q)) {
    evidence.push({
      requirement: 'Resilient Backend & Edge Architecture',
      proof: 'GridForge-AI pairs a Rust/Tauri supervisor and Python/FastAPI service with an offline SQLite WAL outbox, 14-stage evidence chain, and 236 passing local tests.',
      projectId: 'gridforge',
    });
    dives.push('gridforge');
  }

  if (/react|typescript|next|full-stack|fullstack|frontend|node|web|product|ide|plugin/.test(q)) {
    evidence.push({
      requirement: 'Full-Stack Product & Modular Architecture',
      proof: 'Shipped production React/Node.js REST features at Grids Apps LLC and built MindineersOS (150+ typed plugin contracts in TypeScript/Bun/Hono) & CodeAmbers cloud IDE.',
      projectId: 'mindineers',
    });
    dives.push('mindineers', 'codeambers');
  }

  if (/fin|bank|credit|java|angular|enterprise|compliance|role/.test(q)) {
    evidence.push({
      requirement: 'Regulated Multi-Role Workflow Engineering',
      proof: 'Finandrome AI implements human-authorized lending workflows across 6 role-based portals integrating Angular, Java, and Apache Fineract.',
      projectId: 'finandrome',
    });
    dives.push('finandrome');
  }

  if (evidence.length === 0) {
    evidence.push(
      {
        requirement: 'Cross-Border Engineering & Operations Delivery',
        proof: '3 roles across Grids Apps LLC (remote SDE), Fracht Kenya (on-site Nairobi logistics audit), and Samatrix (10,000+ record Python/Pandas pipelines).',
        projectId: 'gridforge',
      },
      {
        requirement: 'Full-Stack & Bounded AI Prototyping',
        proof: '6 verifiable architectures spanning TypeScript, Python, Rust/Tauri, PostgreSQL/pgvector, and automated test verification.',
        projectId: 'aetherq',
      },
    );
    dives.push('gridforge', 'aetherq', 'mindineers');
  }

  const seniorAsked = /senior|staff|principal|5\+|7\+|lead architect/.test(q);

  return {
    fitBand: seniorAsked ? 'Solid Match with Clear Ramp-Up' : 'Strong Alignment',
    summary: `Kartikay’s verified systems align directly with core technical requirements for ${roleTitle.trim()}, particularly around full-stack shipping, backend reliability, and bounded applied AI. His scope is calibrated as an undergraduate Class of 2027 engineer with 3 cross-border roles and 6 verifiable prototypes.`,
    directEvidence: evidence.slice(0, 4),
    transferableFoundations: [
      'Proven ability to work across distributed time zones and on-site international operations (Grids Apps LLC remote · Fracht Kenya in Nairobi).',
      'Strong security & reliability discipline (allow-listed SQL, WAL outbox, 236 automated tests, and strict CSP/rate-limited APIs).',
    ],
    honestGaps: [
      seniorAsked
        ? 'Undergraduate Class of 2027 profile — suited for New Grad, Junior, or Engineering Intern tracks rather than multi-year Senior/Staff ownership.'
        : 'Most flagship architectures are verified prototypes and local/sandboxed test suites rather than multi-region, high-QPS production fleets.',
      'Requires standard onboarding on organization-specific internal infrastructure, on-call playbooks, and domain compliance tooling.',
    ],
    recommendedDeepDives: [...new Set(dives)].slice(0, 3),
  };
}

export default function MandyRoleMatcher({
  onOpenProject,
}: {
  onOpenProject?: (projectId: string) => void;
}) {
  const [roleTitle, setRoleTitle] = useState(ROLE_PRESETS[0].title);
  const [jd, setJd] = useState(ROLE_PRESETS[0].jd);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [report, setReport] = useState<RoleMatchReport | null>(null);

  async function runMatch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (roleTitle.trim().length < 2 || jd.trim().length < 40) {
      setError('Enter a role title and at least 40 characters of requirements.');
      return;
    }
    setBusy(true);
    setError('');

    try {
      const res = await fetch('/api/match-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleTitle: roleTitle.trim(), jobDescription: jd.trim() }),
      });
      const ct = res.headers.get('content-type') ?? '';
      if (!res.ok || !ct.includes('application/json')) {
        throw new Error('fallback');
      }
      const data = (await res.json()) as RoleMatchReport;
      if (!data || typeof data.summary !== 'string' || !Array.isArray(data.directEvidence)) {
        throw new Error('fallback');
      }
      setReport(data);
    } catch {
      // Deterministic grounded fallback when previewing offline without serverless keys
      setReport(buildLocalRoleMatch(roleTitle, jd));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
      <div className="mb-3 flex flex-wrap gap-1.5">
        {ROLE_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setRoleTitle(preset.title);
              setJd(preset.jd);
              setReport(null);
              setError('');
            }}
            className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-mist transition hover:border-accent/40 hover:text-bone"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form onSubmit={runMatch} className="space-y-3">
        <div>
          <label htmlFor="mandy-role-title" className="mb-1 block text-[11px] font-semibold text-bone">
            Role Title
          </label>
          <input
            id="mandy-role-title"
            value={roleTitle}
            maxLength={120}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="e.g. Backend SWE Intern — Zurich / London"
            className="h-10 w-full rounded-xl border border-white/15 bg-black/30 px-3 text-xs text-bone outline-none placeholder:text-smoke focus:border-accent/50"
          />
        </div>
        <div>
          <label htmlFor="mandy-role-jd" className="mb-1 block text-[11px] font-semibold text-bone">
            Job Description / Key Requirements
          </label>
          <textarea
            id="mandy-role-jd"
            rows={4}
            maxLength={6000}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste requirements or stack expectations…"
            className="w-full resize-none rounded-xl border border-white/15 bg-black/30 p-3 text-xs leading-relaxed text-bone outline-none placeholder:text-smoke focus:border-accent/50"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="min-h-11 w-full rounded-xl bg-accent px-4 text-xs font-bold text-ink transition hover:bg-accent-2 disabled:opacity-50"
        >
          {busy ? 'Mapping verified evidence…' : 'Generate Evidence-Mapped Fit Brief'}
        </button>

        {error && (
          <p className="text-xs text-red-300" role="alert">
            {error}
          </p>
        )}
      </form>

      {report && (
        <div className="mt-4 space-y-3 rounded-2xl border border-white/12 bg-black/30 p-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              {report.fitBand}
            </span>
            <span className="font-mono text-[10px] text-smoke">Grounded · Advisory Only</span>
          </div>
          <p className="leading-relaxed text-bone/90">{report.summary}</p>

          <div>
            <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-2">
              Direct Verified Evidence
            </p>
            <div className="space-y-2">
              {report.directEvidence.map((item) => {
                const proj = item.projectId ? projects.find((p) => p.id === item.projectId) : null;
                return (
                  <div key={item.requirement} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                    <p className="font-semibold text-bone">{item.requirement}</p>
                    <p className="mt-0.5 leading-relaxed text-mist">{item.proof}</p>
                    {proj && onOpenProject && (
                      <button
                        type="button"
                        onClick={() => onOpenProject(proj.id)}
                        className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] font-bold text-accent hover:text-accent-2"
                      >
                        Inspect {proj.title} Sandbox ↗
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {report.honestGaps.length > 0 && (
            <div>
              <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300">
                Calibrated Gaps &amp; Ramp-Up
              </p>
              <ul className="space-y-1 text-mist">
                {report.honestGaps.map((gap) => (
                  <li key={gap} className="flex gap-2 leading-relaxed">
                    <span className="text-amber-300">•</span>
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
