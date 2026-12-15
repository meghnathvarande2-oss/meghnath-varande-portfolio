import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { AiMark } from './AiMark';
import { HERO_HIGHLIGHTS, HERO_ROLES, HERO_STATS, PERSONAL_INFO } from '../data/portfolioData';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="section section-hero">
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-copy reveal-up is-visible">
            <div className="hero-kicker"><span className="availability-dot" /> Open to learning &amp; internship opportunities</div>
            <h1 className="hero-title">
              <span className="hero-title-name">{PERSONAL_INFO.firstName}<br />{PERSONAL_INFO.lastName}</span>
              <span className="hero-title-focus">Curious about<br /><em>intelligent</em> systems.</span>
            </h1>
            <div className="hero-role-cycler" aria-live="polite">
              <span className="hero-role-label">Currently</span>
              <span key={roleIndex} className="hero-role-extrude">{HERO_ROLES[roleIndex]}</span>
            </div>
            <p className="hero-subtitle">{PERSONAL_INFO.tagline}</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary"><span>Explore my work</span><ArrowRight size={17} /></a>
              <a href="#contact" className="btn-outline"><Mail size={17} /><span>Let’s connect</span></a>
            </div>
            <div className="hero-quick-links">
              <a href={PERSONAL_INFO.resumePdfPath} target="_blank" rel="noopener noreferrer" className="hero-social-pill"><Download size={14} /><span>Resume</span></a>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hero-social-pill"><Github size={14} /><span>GitHub</span></a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hero-social-pill"><Linkedin size={14} /><span>LinkedIn</span></a>
            </div>
          </div>

          <aside className="hero-panel reveal-up is-visible">
            <div className="hero-panel-top"><span>STUDENT PROFILE <span className="hero-panel-index">/ 01</span></span><span className="hero-panel-live"><span className="availability-dot" /> LEARNING IN PUBLIC</span></div>
            <div className="hero-portrait-wrap">
              <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
              <div className="avatar-ring"><div className="avatar-inner"><img src={PERSONAL_INFO.profilePhotoPath} alt={PERSONAL_INFO.fullName} className="avatar-photo" /></div></div>
              <div className="hero-ai-stamp"><AiMark size={42} /><span>AI<br />/ ML</span></div>
            </div>
            <div className="hero-panel-name"><div><span className="eyebrow">Building, learning, iterating</span><h2>{PERSONAL_INFO.fullName}</h2><p>{PERSONAL_INFO.location} · Diploma student</p></div><a className="hero-down-link" href="#about" aria-label="Scroll to About Me"><ArrowDown size={18} /></a></div>
            <div className="hero-highlights"><span className="eyebrow">A few things about my path</span><ul className="highlights-list">{HERO_HIGHLIGHTS.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="stats-grid">{HERO_STATS.map((stat) => <div key={stat.label} className="stat-box"><div className="stat-value">{stat.value}</div><div className="stat-label">{stat.label}</div></div>)}</div>
          </aside>
        </div>
        <div className="hero-bottom-note"><span>01 / A STUDENT BUILDING TOWARD THE FUTURE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
    </section>
  );
}
