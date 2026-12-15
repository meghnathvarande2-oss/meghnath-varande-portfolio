import { CSSProperties, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, ExternalLink, Layers, LayoutGrid } from 'lucide-react';
import { ADDITIONAL_CERTIFICATIONS, PRIMARY_CERTIFICATIONS } from '../data/portfolioData';
import { CertIssuerLogo } from './BrandLogos';

/**
 * Separated into two distinct sections:
 * 1. Certifications & Achievements (3D Card Stack Showcase without issuer pill bar above)
 * 2. Additional Certifications & Courses (Hover-animated 3-column card grid)
 */
export function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack');
  const total = PRIMARY_CERTIFICATIONS.length;

  const stepStack = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  return (
    <>
      <section id="certifications" className="section section-reveal">
        <div className="container">
          <div className="section-header-center reveal-up">
            <div className="section-heading-row">
              <span className="eyebrow">Credentials</span>
              <h2 className="section-heading section-heading-centered">
                Certifications &amp; <span className="text-gradient-shimmer">Achievements</span>
              </h2>
            </div>
            <p className="section-subtitle">
              Verified technical certifications and continuous learning credentials across Python,
              Generative AI, and foundational AI systems.
            </p>
          </div>

          <div className="cert-stack-controls reveal-up">
            {viewMode === 'stack' && (
              <>
                <button
                  type="button"
                  onClick={() => stepStack(-1)}
                  className="filter-tab"
                  aria-label="Previous certification card"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <ChevronLeft size={16} />
                  <span>Prev</span>
                </button>

                <span className="cert-stack-counter">
                  {activeIndex + 1} / {total}
                </span>

                <button
                  type="button"
                  onClick={() => stepStack(1)}
                  className="filter-tab"
                  aria-label="Next certification card"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setViewMode((prev) => (prev === 'stack' ? 'grid' : 'stack'))}
              className={`filter-tab ${viewMode === 'grid' ? 'is-active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              {viewMode === 'stack' ? <LayoutGrid size={14} /> : <Layers size={14} />}
              <span>{viewMode === 'stack' ? 'View All Grid' : 'Stack Showcase'}</span>
            </button>
          </div>

          {viewMode === 'stack' ? (
            <div className="cert-stack-stage" role="region" aria-label="Certification card stack showcase">
              {PRIMARY_CERTIFICATIONS.map((cert, index) => {
                const offset = (index - activeIndex + total) % total;
                return (
                  <article
                    key={cert.id}
                    className="cert-stack-card"
                    data-offset={offset}
                    aria-hidden={offset !== 0}
                    onClick={() => {
                      if (offset !== 0) setActiveIndex(index);
                    }}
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
                        <div className="cert-logo-badge">
                          <CertIssuerLogo issuerKey={cert.issuerKey} size={24} />
                        </div>
                        <span className="eyebrow" style={{ fontSize: '0.68rem', letterSpacing: '0.14em' }}>
                          {cert.issuer}
                        </span>
                      </div>

                      <h3 style={{ marginTop: '1.3rem', fontSize: '1.3rem', lineHeight: 1.3 }}>
                        {cert.title}
                      </h3>
                      {cert.issuedDate && (
                        <p style={{ marginTop: '0.45rem', fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                          Issued {cert.issuedDate}
                        </p>
                      )}
                    </div>

                    <div
                      style={{
                        paddingTop: '1rem',
                        borderTop: '1px solid var(--glass-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                      }}
                    >
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                          style={{ padding: '0.65rem 1.2rem', fontSize: '0.82rem' }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{cert.statusLabel}</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="pill-tag" style={{ fontSize: '0.76rem', padding: '0.35rem 0.85rem' }}>
                          <Clock size={13} />
                          <span>{cert.statusLabel}</span>
                        </span>
                      )}

                      {offset === 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            stepStack(1);
                          }}
                          className="text-action-btn"
                        >
                          <span>Next Card</span>
                          <ChevronRight size={14} />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="certs-grid">
              {PRIMARY_CERTIFICATIONS.map((cert, index) => (
                <article
                  key={cert.id}
                  className="glass card-3d cert-card card-switch-enter"
                  style={{ '--stagger': index } as CSSProperties}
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
                      <div className="cert-logo-badge">
                        <CertIssuerLogo issuerKey={cert.issuerKey} size={22} />
                      </div>
                      <span className="eyebrow" style={{ fontSize: '0.66rem', letterSpacing: '0.14em' }}>
                        {cert.issuer}
                      </span>
                    </div>

                    <h3 style={{ marginTop: '1rem', fontSize: '1.05rem', lineHeight: 1.35 }}>
                      {cert.title}
                    </h3>
                    {cert.issuedDate && (
                      <p style={{ marginTop: '0.35rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                        {cert.issuedDate}
                      </p>
                    )}
                  </div>

                  <div
                    style={{
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--glass-border)',
                    }}
                  >
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-action-btn"
                      >
                        <span>{cert.statusLabel}</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span
                        className="pill-tag"
                        style={{ fontSize: '0.72rem', padding: '0.28rem 0.7rem' }}
                      >
                        <Clock size={12} />
                        <span>{cert.statusLabel}</span>
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="courses" className="section section-reveal">
        <div className="container">
          <div className="section-header-center reveal-up">
            <div className="section-heading-row">
              <span className="eyebrow">Continuous Learning</span>
              <h2 className="section-heading section-heading-centered">
                Additional Certifications &amp; <span className="text-gradient-shimmer">Courses</span>
              </h2>
            </div>
            <p className="section-subtitle">
              Completed coursework and foundational workshops in Generative AI, prompt design,
              leadership, and communication skills.
            </p>
          </div>

          <div className="additional-certs-grid">
            {ADDITIONAL_CERTIFICATIONS.map((item, index) => (
              <article
                key={`${item.issuer}-${item.title}`}
                className="glass card-3d additional-cert-card reveal-up"
                style={{ '--stagger': index % 3 } as CSSProperties}
              >
                <div className="cert-logo-badge" style={{ width: '40px', height: '40px' }}>
                  <CertIssuerLogo issuerKey={item.issuerKey} size={20} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      color: 'var(--olive)',
                    }}
                  >
                    {item.issuer}
                    {item.issuedDate ? ` · ${item.issuedDate}` : ''}
                  </span>
                  {item.credentialUrl ? (
                    <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-action-btn">
                      <span>{item.title}</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.38 }}>
                      {item.title}
                    </h3>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
