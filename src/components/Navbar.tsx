import {
  Award,
  Code2,
  Cpu,
  FileText,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AiMark } from './AiMark';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  theme: 'light' | 'dark';
  mobileOpen: boolean;
  onToggleTheme: () => void;
  onOpenMobile: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certifications', label: 'Credentials', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Centered floating glass pill navigation bar with theme toggle, direct Resume PDF link,
 * and responsive slide-over mobile drawer matching the reference layout.
 */
export function Navbar({
  activeSection,
  theme,
  mobileOpen,
  onToggleTheme,
  onOpenMobile,
  onCloseMobile,
}: NavbarProps) {
  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar-inner">
          <a href="#home" className="brand-lockup" aria-label="Meghnath Varande, home"><span className="brand-mark"><AiMark size={34} /></span><span className="brand-copy"><strong>MEGHNATH</strong><small>AI / ML STUDENT</small></span></a>
          <div className="navbar-pill" role="menubar">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                role="menuitem"
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PERSONAL_INFO.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-btn"
              role="menuitem"
              style={{ textDecoration: 'none' }}
            >
              Resume
            </a>
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              onClick={onToggleTheme}
              className="icon-square-btn"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-pressed={theme === 'dark'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <button
              type="button"
              onClick={onOpenMobile}
              className="icon-square-btn mobile-menu-trigger"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <>
          <div
            className="mobile-backdrop"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div>
              <div className="mobile-drawer-header">
                <span className="mobile-drawer-logo"><AiMark size={25} /> MENU</span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="icon-square-btn"
                  aria-label="Close mobile menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mobile-drawer-links">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={onCloseMobile}
                      className={`mobile-drawer-link ${
                        activeSection === item.id ? 'is-active' : ''
                      }`}
                    >
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
                <a
                  href={PERSONAL_INFO.resumePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onCloseMobile}
                  className="mobile-drawer-link"
                >
                  <FileText size={17} />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            <div className="mobile-drawer-footer">
              &copy; {new Date().getFullYear()} {PERSONAL_INFO.fullName}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
