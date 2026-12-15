import { CSSProperties, useRef, useState } from 'react';
import {
  BarChart3,
  Bot,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Divide,
  ExternalLink,
  Gamepad2,
  Github,
  Hash,
  Info,
  Landmark,
  Package,
  Wallet,
  X,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, ProjectItem } from '../data/portfolioData';

type FilterType = 'all' | 'ai-data' | 'python' | 'c';

const PROJECT_ICON_MAP: Record<ProjectItem['iconKey'], typeof Bot> = {
  bot: Bot,
  package: Package,
  barChart: BarChart3,
  wallet: Wallet,
  gamepad: Gamepad2,
  calculator: Calculator,
  hash: Hash,
  landmark: Landmark,
  divide: Divide,
};

const FILTER_OPTIONS: { id: FilterType; label: string }[] = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  { id: 'ai-data', label: `AI & Data (${PROJECTS.filter((p) => p.filterGroup === 'ai-data').length})` },
  { id: 'python', label: `Software & Apps (${PROJECTS.filter((p) => p.filterGroup === 'python').length})` },
  { id: 'c', label: `C Programming (${PROJECTS.filter((p) => p.filterGroup === 'c').length})` },
];

/**
 * Projects section presented as a clean horizontal Scroll Cards Track (no folders)
 * with scroll-triggered reveal animations, category filters, and detail modal.
 */
export function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  const handleFilterChange = (nextFilter: FilterType) => {
    setFilter(nextFilter);
    setHasFiltered(true);
    if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="section section-reveal">
      <div className="container">
        <div className="section-header-center reveal-up">
          <div className="section-heading-row">
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-heading section-heading-centered">
              Featured <span className="text-gradient-shimmer">Projects</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Projects in AI, data analysis, Python, C, and web development. Scroll across
            the cards or filter by focus area.
          </p>
        </div>

        <div className="projects-scroll-controls reveal-up">
          <div className="filter-bar" style={{ marginBottom: 0 }} role="tablist" aria-label="Filter projects by category">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={filter === opt.id}
                onClick={() => handleFilterChange(opt.id)}
                className={`filter-tab ${filter === opt.id ? 'is-active' : ''}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              className="icon-square-btn"
              aria-label="Scroll projects left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              className="icon-square-btn"
              aria-label="Scroll projects right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="projects-scroll-track" aria-label="Scrollable project cards">
          {visibleProjects.map((project, index) => {
            const Icon = PROJECT_ICON_MAP[project.iconKey];
            return (
              <article
                key={`${filter}-${project.id}`}
                className={`glass card-3d project-template-card ${
                  hasFiltered ? 'card-switch-enter' : 'scroll-card-reveal'
                }`}
                style={
                  {
                    '--stagger': index,
                    '--row-stagger': Math.min(index, 2),
                  } as CSSProperties
                }
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <div className="icon-badge">
                      <Icon size={20} />
                    </div>
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} repository on GitHub`}
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        <ExternalLink size={17} />
                      </a>
                    ) : (
                      <span className="proficiency-badge">{project.category}</span>
                    )}
                  </div>

                  <h3 style={{ marginTop: '1.1rem', fontSize: '1.12rem' }}>{project.title}</h3>
                  <p
                    style={{
                      marginTop: '0.5rem',
                      fontSize: '0.86rem',
                      color: 'var(--color-text-mid)',
                    }}
                  >
                    {project.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.9rem' }}>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="pill-tag"
                        style={{ fontSize: '0.72rem', padding: '0.26rem 0.65rem' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-actions">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-action-btn"
                    >
                      <Info size={14} />
                      <span>View Features</span>
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-action-btn"
                      >
                        <Github size={14} />
                        <span>View Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
          <a
            href={`${PERSONAL_INFO.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
            }}
          >
            <span>See All Projects on GitHub</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
              <div>
                <span className="eyebrow">{selectedProject.category}</span>
                <h3 style={{ marginTop: '0.35rem', fontSize: '1.45rem' }}>{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="icon-square-btn"
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ marginTop: '0.9rem', fontSize: '0.94rem', color: 'var(--color-text-mid)' }}>
              {selectedProject.description}
            </p>

            <h4 style={{ marginTop: '1.35rem', fontSize: '0.9rem' }}>Key Features</h4>
            <ul
              style={{
                marginTop: '0.55rem',
                paddingLeft: '1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
                fontSize: '0.88rem',
                color: 'var(--color-text-mid)',
              }}
            >
              {selectedProject.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>

            {selectedProject.limitationNote && (
              <div
                style={{
                  marginTop: '1.1rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--r-md)',
                  background: 'var(--color-pill-bg)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.84rem',
                  color: 'var(--color-text-mid)',
                }}
              >
                {selectedProject.limitationNote}
              </div>
            )}

            <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="pill-tag">
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.repoUrl && (
              <div style={{ marginTop: '1.5rem' }}>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Github size={16} />
                  <span>Open Repository ({selectedProject.repoLabel})</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
