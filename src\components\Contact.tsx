import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

/**
 * Contact section matching the reference 0.9fr / 1.1fr layout.
 * Opens Gmail Web Compose cleanly in a new tab (with mailto & clipboard fallbacks)
 * so email delivery works reliably across browsers and webviews without fake success states.
 */
export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftUrls, setDraftUrls] = useState<{ gmail: string; mailto: string; formatted: string } | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subjectText = `Portfolio Inquiry from ${name.trim()}`;
    const bodyText = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    const formatted = `To: ${PERSONAL_INFO.email}\nSubject: ${subjectText}\n\n${bodyText}`;

    setDraftUrls({ gmail, mailto, formatted });
    window.open(gmail, '_blank', 'noopener,noreferrer');
  };

  const handleCopyDraft = async () => {
    if (!draftUrls) return;
    try {
      await navigator.clipboard.writeText(draftUrls.formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section section-reveal">
      <div className="container">
        <div className="section-header-center reveal-up">
          <div className="section-heading-row">
            <span className="eyebrow">Let&apos;s Talk</span>
            <h2 className="section-heading section-heading-centered">
              Get In <span className="text-gradient-shimmer">Touch</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Open to learning collaborations, AI/ML and Python software projects, and internship
            opportunities. Reach out directly via email, LinkedIn, or GitHub.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards-stack reveal-up">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass contact-card card-3d"
            >
              <div className="icon-badge">
                <Linkedin size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>LinkedIn</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  {PERSONAL_INFO.linkedinHandle}
                </div>
              </div>
            </a>

            <a href={`mailto:${PERSONAL_INFO.email}`} className="glass contact-card card-3d">
              <div className="icon-badge">
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Email Me</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  {PERSONAL_INFO.email}
                </div>
              </div>
            </a>

            <a href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`} className="glass contact-card card-3d">
              <div className="icon-badge">
                <Phone size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Call Me</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  {PERSONAL_INFO.phone}
                </div>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass contact-card card-3d"
            >
              <div className="icon-badge">
                <Github size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>GitHub</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  @{PERSONAL_INFO.githubUsername}
                </div>
              </div>
            </a>

            <a
              href="https://www.openstreetmap.org/?mlat=17.37&mlon=73.90#map=12/17.37/73.90"
              target="_blank"
              rel="noopener noreferrer"
              className="glass contact-card card-3d"
            >
              <div className="icon-badge">
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Location</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </a>
          </div>

          <div className="glass-strong contact-form-card reveal-up">
            <h3 style={{ fontSize: '1.22rem' }}>Send a Message</h3>
            <p style={{ marginTop: '0.35rem', fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
              Submitting opens a pre-filled email draft to {PERSONAL_INFO.email} in Gmail (with
              mail app and copy options).
            </p>

            <form
              onSubmit={handleSubmit}
              style={{ marginTop: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1.05rem' }}
            >
              <div>
                <label htmlFor="from_name" className="form-label">
                  Your Name
                </label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="from_email" className="form-label">
                  Your Email
                </label>
                <input
                  id="from_email"
                  name="from_email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-input"
                  placeholder="Write your message..."
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                <Send size={16} />
                <span>Send via Gmail</span>
              </button>
            </form>

            {draftUrls && (
              <div
                style={{
                  marginTop: '1rem',
                  padding: '0.9rem 1rem',
                  borderRadius: 'var(--r-md)',
                  background: 'var(--color-pill-bg)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.82rem',
                  color: 'var(--color-text-mid)',
                }}
              >
                <div>
                  Your email draft for <strong>{PERSONAL_INFO.email}</strong> is ready:
                </div>
                <div
                  style={{
                    marginTop: '0.6rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.9rem',
                    alignItems: 'center',
                  }}
                >
                  <a
                    href={draftUrls.gmail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action-btn"
                  >
                    <ExternalLink size={14} />
                    <span>Open in Gmail</span>
                  </a>
                  <a href={draftUrls.mailto} className="text-action-btn">
                    <Mail size={14} />
                    <span>Open Mail App</span>
                  </a>
                  <button type="button" onClick={handleCopyDraft} className="text-action-btn">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy Email & Message'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
