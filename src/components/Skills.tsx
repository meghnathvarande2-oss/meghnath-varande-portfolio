import { useState } from 'react';
import { Brain, ChevronLeft, ChevronRight, Code2, Cpu, Globe, Users, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

const ICON_MAP: Record<SkillCategory['iconKey'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  brain: Brain,
  wrench: Wrench,
  cpu: Cpu,
  users: Users,
};

const SHORT_TAB_LABELS: Record<string, string> = {
  'Programming Languages': 'Languages',
  'Web Development': 'Web Dev',
  'AI, Machine Learning & Data Science': 'AI & ML',
  'Tools & Platforms': 'Tools',
  'Computer Science Fundamentals': 'CS Core',
  'Professional Skills': 'Soft Skills',
};

/**
 * Technical & Professional Skills displayed inside a single cohesive
 * Switching-Tabs Card container (with integrated top tabs and zero floating text above).
 */
export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SKILL_CATEGORIES[activeIndex];
  const Icon = ICON_MAP[current.iconKey];

  const stepTab = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length);
  };

  return (
    <section id="skills" className="section section-reveal">
      <div className="container">
        <div className="section-header-center reveal-up">
          <div className="section-heading-row">
            <span className="eyebrow">Capabilities</span>
            <h2 className="section-heading section-heading-centered">
              Technical <span className="text-gradient-shimmer">Skills</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Switch tabs directly inside the card to explore programming languages, web technologies,
            AI/ML concepts, tools, CS fundamentals, and professional skills.
          </p>
        </div>

        <article className="glass-strong skills-tabbed-card reveal-up">
          <div className="card-tabs-strip" role="tablist" aria-label="Skill category tabs">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.title}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                onClick={() => setActiveIndex(idx)}
                className={`card-tab-btn ${activeIndex === idx ? 'is-active' : ''}`}
              >
                {SHORT_TAB_LABELS[cat.title] ?? cat.title}
              </button>
            ))}
          </div>

          <div key={current.title} className="skills-tabbed-body skill-tab-switch">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <div className="icon-badge">
                <Icon size={21} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>{current.title}</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {current.skills.map((skill) => (
                <div key={skill.name} className="skill-item-row">
                  <span style={{ fontWeight: 600 }}>{skill.name}</span>
                  {skill.proficiency && (
                    <span className="proficiency-badge">{skill.proficiency}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="skills-tabbed-footer">
            <button
              type="button"
              onClick={() => stepTab(-1)}
              className="filter-tab"
              aria-label="Previous skill tab"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.42rem 0.85rem' }}
            >
              <ChevronLeft size={15} />
              <span>Prev</span>
            </button>
            <span className="cert-stack-counter">
              {activeIndex + 1} / {SKILL_CATEGORIES.length}
            </span>
            <button
              type="button"
              onClick={() => stepTab(1)}
              className="filter-tab"
              aria-label="Next skill tab"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.42rem 0.85rem' }}
            >
              <span>Next</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
