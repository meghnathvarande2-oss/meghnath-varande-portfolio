import { Download, Printer, X } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION_ITEMS,
  INTERNSHIP_SELECTION,
  LANGUAGES,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Clean printable Resume Summary modal populated strictly from verified facts.
 * Also supports direct PDF download once public/resume.pdf is provided.
 */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Summary"
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
          <div>
            <span className="eyebrow">Resume Overview</span>
            <h3 style={{ marginTop: '0.35rem', fontSize: '1.5rem' }}>{PERSONAL_INFO.fullName}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
              {PERSONAL_INFO.headline} · {PERSONAL_INFO.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-square-btn"
            aria-label="Close resume modal"
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            marginTop: '1rem',
            padding: '0.8rem 1rem',
            borderRadius: 'var(--r-md)',
            background: 'var(--color-pill-bg)',
            border: '1px solid var(--color-border)',
            fontSize: '0.82rem',
            color: 'var(--color-text-mid)',
          }}
        >
          {PERSONAL_INFO.hasResumePdf ? (
            <a
              href={PERSONAL_INFO.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download size={16} />
              <span>Download Resume PDF</span>
            </a>
          ) : (
            <span>
              Resume PDF file has not been uploaded yet (place your PDF at{' '}
              <code>public/resume.pdf</code> and enable <code>hasResumePdf</code>). Below is your
              verified resume summary ready to print or save as PDF.
            </span>
          )}
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <h4 style={{ fontSize: '0.92rem', color: 'var(--olive)' }}>Profile</h4>
            <p style={{ marginTop: '0.3rem', fontSize: '0.86rem', color: 'var(--color-text-mid)' }}>
              {ABOUT_PARAGRAPHS[0]} {ABOUT_PARAGRAPHS[2]}
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', color: 'var(--olive)' }}>Education</h4>
            {EDUCATION_ITEMS.map((edu) => (
              <div key={edu.title} style={{ marginTop: '0.45rem', fontSize: '0.85rem' }}>
                <strong>{edu.title}</strong> — {edu.institution} ({edu.period}) ·{' '}
                <span>{edu.statusOrScore}</span>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', color: 'var(--olive)' }}>Internship Selection</h4>
            <p style={{ marginTop: '0.3rem', fontSize: '0.85rem', color: 'var(--color-text-mid)' }}>
              {INTERNSHIP_SELECTION.title} ({INTERNSHIP_SELECTION.status})
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', color: 'var(--olive)' }}>Technical Skills</h4>
            <div style={{ marginTop: '0.35rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.84rem' }}>
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.title}>
                  <strong>{cat.title}:</strong>{' '}
                  {cat.skills
                    .map((s) => (s.proficiency ? `${s.name} (${s.proficiency})` : s.name))
                    .join(', ')}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', color: 'var(--olive)' }}>Languages</h4>
            <p style={{ marginTop: '0.3rem', fontSize: '0.84rem' }}>
              {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' · ')}
            </p>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => window.print()} className="btn-primary">
            <Printer size={16} />
            <span>Print / Save as PDF</span>
          </button>
          <button type="button" onClick={onClose} className="btn-outline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
