import { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_HIGHLIGHTS, HERO_ROLES, HERO_STATS, PERSONAL_INFO } from '../data/portfolioData';

/**
 * Two-column Hero featuring an animated one-by-one extruded/glowing role cycler,
 * profile portrait, quick highlights, and verified metrics.
 */
export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="section section-hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy reveal-up is-visible">
            <span className="eyebrow">AI &amp; ML diploma student · internship candidate</span>

            <h1 className="hero-title">
              <span className="text-gradient-olive" style={{ display: 'block' }}>
                {PERSONAL_INFO.firstName}
              </span>
              <span className="text-gradient-olive" style={{ display: 'block' }}>
                {PERSONAL_INFO.lastName}
              </span>
              <span className="text-gradient-shimmer" style={{ display: 'block' }}>
                AI &amp; ML
              </span>
              <span className="text-gradient-shimmer" style={{ display: 'block' }}>
                Developer
              </span>
            </h1>

            <div className="hero-role-cycler" aria-live="polite">
              <span key={roleIndex} className="hero-role-extrude">
                {HERO_ROLES[roleIndex]}
              </span>
            </div>

            <p className="hero-subtitle">{PERSONAL_INFO.tagline}</p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                <span>Explore My Projects</span>
                <ArrowRight size={17} />
              </a>
              <a
                href="#contact"
                className="btn-outline"
              >
                <Mail size={17} />
                <span>Internship Opportunities</span>
              </a>
            </div>

            <div className="hero-quick-links">
              <a
                href={PERSONAL_INFO.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
              >
                <Download size={14} />
                <span>Download Resume</span>
              </a>
              <a href="#contact" className="hero-social-pill">
                <Mail size={14} />
                <span>Contact Me</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
              >
                <Linkedin size={14} />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

          <aside className="hero-panel glass-strong card-3d reveal-up is-visible">
            <div className="avatar-ring">
              <div className="avatar-inner">
                <img
                  src={PERSONAL_INFO.profilePhotoPath}
                  alt={PERSONAL_INFO.fullName}
                  className="avatar-photo"
                />
              </div>
            </div>

            <div className="hero-highlights">
              <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                Quick Highlights
              </span>
              <ul className="highlights-list">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>

            <div className="stats-grid">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
