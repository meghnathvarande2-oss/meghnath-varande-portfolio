import { CSSProperties } from 'react';
import { Award, ExternalLink, GraduationCap, Languages as LanguagesIcon, MapPin } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION_ITEMS,
  INTERNSHIP_SELECTION,
  LANGUAGES,
  PERSONAL_INFO,
} from '../data/portfolioData';

const FOCUS_PILLS = [
  'Python & AI/ML',
  'Generative AI & LLM fundamentals',
  'NumPy & Pandas',
  'C / C++ / Java / SQL',
  'SQL, JSON & data analysis',
];

/**
 * 3-column Bento Grid with sequential one-by-one card entrance animation up to Education
 * and interactive SVG map (single profile portrait kept cleanly in Hero).
 */
export function About() {
  return (
    <section id="about" className="section section-reveal">
      <div className="container">
        <div className="section-header-center reveal-up">
          <h2 className="section-heading section-heading-centered">
            About <span className="text-gradient-shimmer">Me</span>
          </h2>
        </div>

        <div className="about-bento">
          {/* 1. Profile Tile */}
          <article
            className="bento-tile glass card-3d tile-profile reveal-up"
            style={{ '--stagger': 0 } as CSSProperties}
          >
            <span className="eyebrow">Profile</span>
            <h3 style={{ marginTop: '0.55rem', fontSize: '1.35rem' }}>
              {PERSONAL_INFO.fullName}
            </h3>
            <p
              style={{
                marginTop: '0.2rem',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: 'var(--color-text-muted)',
              }}
            >
              {PERSONAL_INFO.headline}
            </p>
            <p
              style={{
                marginTop: '0.9rem',
                fontSize: '0.88rem',
                color: 'var(--color-text-mid)',
              }}
            >
              {ABOUT_PARAGRAPHS[0]} {ABOUT_PARAGRAPHS[1]}
            </p>
            <div style={{ marginTop: '1.1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="pill-tag">
                <MapPin size={13} />
                {PERSONAL_INFO.location}
              </span>
              <span className="pill-tag pill-tag-solid">Diploma Student</span>
            </div>
          </article>

          {/* 2. Technical Focus + Languages Tile */}
          <article
            className="bento-tile glass card-3d tile-focus reveal-up"
            style={{ '--stagger': 1 } as CSSProperties}
          >
            <h3 style={{ fontSize: '1.25rem' }}>Technical Focus &amp; Career Goals</h3>
            <p
              style={{
                marginTop: '0.65rem',
                fontSize: '0.9rem',
                color: 'var(--color-text-mid)',
              }}
            >
              {ABOUT_PARAGRAPHS[2]}
            </p>

            <div style={{ marginTop: '1.1rem', display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {FOCUS_PILLS.map((pill) => (
                <span key={pill} className="pill-tag">
                  {pill}
                </span>
              ))}
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--glass-border)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--olive)',
                }}
              >
                <LanguagesIcon size={14} />
                <span>Languages</span>
              </div>
              <div style={{ marginTop: '0.65rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {LANGUAGES.map((lang) => (
                  <span key={lang.name} className="pill-tag">
                    <strong>{lang.name}</strong>
                    <span style={{ opacity: 0.78 }}>· {lang.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* 3. Applied Learning Tile */}
          <article
            className="bento-tile glass card-3d tile-internship reveal-up"
            style={{ '--stagger': 2 } as CSSProperties}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className="eyebrow">Internship Selection</span>
                <Award size={18} style={{ color: 'var(--olive)' }} />
              </div>

              <h3 style={{ marginTop: '0.75rem', fontSize: '1.15rem', lineHeight: 1.35 }}>
                {INTERNSHIP_SELECTION.title}
              </h3>

              <div style={{ marginTop: '0.65rem' }}>
                <span className="pill-tag pill-tag-solid">{INTERNSHIP_SELECTION.status}</span>
              </div>

              <p
                style={{
                  marginTop: '0.9rem',
                  fontSize: '0.86rem',
                  color: 'var(--color-text-mid)',
                }}
              >
                {INTERNSHIP_SELECTION.summary}
              </p>
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                paddingTop: '0.9rem',
                borderTop: '1px solid var(--glass-border)',
              }}
            >
              <a
                href={INTERNSHIP_SELECTION.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-action-btn"
              >
                <span>View datheonproject on GitHub</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </article>

          {/* 4. Center Bottom Location Map Tile */}
          <div
            className="bento-tile glass card-3d tile-location reveal-up"
            style={{ '--stagger': 3 } as CSSProperties}
          >
            <svg
              viewBox="0 0 360 280"
              style={{ width: '100%', height: '100%', display: 'block' }}
              role="img"
              aria-label="Map marker for Patan, Maharashtra, India"
            >
              <defs>
                <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(65, 91, 6, 0.18)" />
                  <stop offset="100%" stopColor="rgba(139, 171, 42, 0.08)" />
                </linearGradient>
              </defs>
              <rect width="360" height="280" fill="url(#mapBg)" />
              <g stroke="rgba(65, 91, 6, 0.16)" strokeWidth="1" fill="none">
                <path d="M0 55 Q 120 30, 240 70 T 360 48" />
                <path d="M0 135 Q 140 168, 260 115 T 360 155" />
                <path d="M0 215 Q 100 190, 220 225 T 360 205" />
                <path d="M60 0 L 85 280" />
                <path d="M180 0 L 168 280" />
                <path d="M290 0 L 308 280" />
              </g>
              <circle cx="176" cy="136" r="34" fill="rgba(106, 140, 26, 0.18)" />
              <circle cx="176" cy="136" r="18" fill="rgba(65, 91, 6, 0.25)" />
              <path
                d="M176 114c-7.7 0-14 6.3-14 14 0 9.9 14 24 14 24s14-14.1 14-24c0-7.7-6.3-14-14-14z"
                fill="#415b06"
                stroke="#faf6f0"
                strokeWidth="2.2"
              />
              <circle cx="176" cy="128" r="4.5" fill="#faf6f0" />
              <text
                x="176"
                y="94"
                textAnchor="middle"
                fill="currentColor"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                {PERSONAL_INFO.coordinates}
              </text>
            </svg>

            <span className="location-badge" style={{ left: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <MapPin size={11} />
              {PERSONAL_INFO.locationShort}
            </span>
            <a
              href="https://www.openstreetmap.org/?mlat=17.37&mlon=73.90#map=12/17.37/73.90"
              target="_blank"
              rel="noopener noreferrer"
              className="location-badge"
              style={{ right: '0.85rem', textDecoration: 'none' }}
              title="Open Patan, Maharashtra on OpenStreetMap"
            >
              {PERSONAL_INFO.timezone} · Map ↗
            </a>
          </div>

          {/* 5. Education Tile */}
          <article
            className="bento-tile glass card-3d tile-education reveal-up"
            style={{ '--stagger': 4 } as CSSProperties}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className="eyebrow">Education</span>
                <GraduationCap size={18} style={{ color: 'var(--olive)' }} />
              </div>

              <div style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {EDUCATION_ITEMS.map((edu, index) => (
                  <div
                    key={edu.title}
                    style={{
                      paddingTop: index > 0 ? '1rem' : 0,
                      borderTop: index > 0 ? '1px solid var(--glass-border)' : 'none',
                    }}
                  >
                    <h4 style={{ fontSize: '0.98rem', lineHeight: 1.35 }}>{edu.title}</h4>
                    <p
                      style={{
                        marginTop: '0.25rem',
                        fontSize: '0.82rem',
                        color: 'var(--color-text-mid)',
                      }}
                    >
                      {edu.institution}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      {edu.locationOrBoard} · {edu.period}
                    </p>
                    {edu.details && (
                      <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.15rem' }}>
                        {edu.details}
                      </p>
                    )}
                    <div style={{ marginTop: '0.5rem' }}>
                      <span className="pill-tag pill-tag-solid">{edu.statusOrScore}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
