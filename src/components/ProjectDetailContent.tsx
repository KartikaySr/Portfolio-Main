import type { Project } from '../data/portfolio';
import ProjectSandbox from './ProjectSandbox';

export default function ProjectDetailContent({ project }: { project: Project }) {
  return (
    <div className="project-detail-content">
      <p className="project-detail-logline">{project.logline}</p>

      {project.verificationScope && (
        <div
          className="mb-5 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-xs leading-relaxed text-[#cfd6e4]"
          style={{ borderLeftColor: project.palette.accent, borderLeftWidth: 3 }}
        >
          <strong className="mr-2 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: project.palette.accent }}>
            Verification Scope:
          </strong>
          <span>{project.verificationScope}</span>
        </div>
      )}

      <div className="project-detail-section project-detail-stack">
        <h4>Technology</h4>
        <div className="project-detail-tags">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>

      {project.metrics.length > 0 && (
        <div className="project-detail-section project-detail-metrics">
          <h4>Evidence &amp; Scope</h4>
          <div className="project-detail-metric-grid">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive System Micro-Sandbox */}
      <ProjectSandbox project={project} />

      {(project.tradeoff || project.failureMode) && (
        <div className="project-detail-section grid gap-3 sm:grid-cols-2">
          {project.tradeoff && (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <h4 style={{ marginBottom: 6 }}>Key Architectural Trade-off</h4>
              <p className="m-0 text-xs leading-relaxed text-[#d6dce8]">{project.tradeoff}</p>
            </div>
          )}
          {project.failureMode && (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <h4 style={{ marginBottom: 6 }}>Failure Mode &amp; Safety Boundary</h4>
              <p className="m-0 text-xs leading-relaxed text-[#d6dce8]">{project.failureMode}</p>
            </div>
          )}
        </div>
      )}

      <div className="project-detail-section">
        <h4>Contribution</h4>
        <ul className="project-detail-list">
          {project.build.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      <div className="project-detail-section">
        <h4>Capabilities</h4>
        <ul className="project-detail-list">
          {project.features.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      {project.architecture && (
        <div className="project-detail-section">
          <h4>Connected System Pipeline</h4>
          <dl className="project-detail-architecture">
            {project.architecture.map((item, idx) => (
              <div key={item.label} style={{ borderTopColor: project.palette.accent, borderTopWidth: 2 }}>
                <dt>
                  <span className="mr-1.5 font-mono text-[10px]" style={{ color: project.palette.accent }}>
                    0{idx + 1}
                  </span>
                  {item.label}
                </dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="project-detail-links">
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Source on GitHub ↗</a>}
        {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">Open live demo ↗</a>}
      </div>
    </div>
  );
}
