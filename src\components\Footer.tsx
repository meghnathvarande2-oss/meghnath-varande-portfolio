import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

/**
 * 3-column Footer matching the reference layout and typography.
 */
export function Footer() {
  return (
    <footer className="site-footer section-reveal">
      <div className="footer-grid">
        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'var(--olive)',
            }}
          >
            {PERSONAL_INFO.brandCode}
          </div>
          <div style={{ marginTop: '0.35rem', fontSize: '1.08rem', fontWeight: 700 }}>
            {PERSONAL_INFO.fullName}
          </div>
          <div style={{ marginTop: '0.35rem', fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
            AI · ML · Python · Software Dev
          </div>
        </div>

        <div>
          <div className="footer-heading">Quick Links</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <a href="#home" className="footer-link">Home</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#skills" className="footer-link">Skills</a>
            <a href="#projects" className="footer-link">Projects</a>
            <a href="#certifications" className="footer-link">Credentials</a>
            <a href="#contact" className="footer-link">Contact</a>
            <a
              href={PERSONAL_INFO.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Resume
            </a>
          </div>
        </div>

        <div>
          <div className="footer-heading">Contact</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="footer-link">
              <Mail size={16} />
              <span>Email</span>
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              className="footer-link"
            >
              <Phone size={16} />
              <span>Phone</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
