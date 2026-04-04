import { useRef, useEffect } from 'react';
import { useScrollReveal } from '../../hooks';
import { skills } from '../../data/portfolio';

function SkillBar({ name, level, icon, delay, isVisible }: {
  name: string; level: number; icon: string; delay: number; isVisible: boolean;
}) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && fillRef.current) {
      setTimeout(() => {
        if (fillRef.current) {
          fillRef.current.style.transform = `scaleX(${level / 100})`;
        }
      }, delay * 100);
    }
  }, [isVisible, level, delay]);

  return (
    <div
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : 'translateX(-20px)',
        transition: `all 0.5s ease ${delay * 0.08}s`,
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16 }}>{icon}</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</span>
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          color: 'var(--accent)',
        }}>{level}%</span>
      </div>
      <div className="skill-bar">
        <div ref={fillRef} className="skill-bar-fill" />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      <div className="container">
        <div ref={ref}>
          <div className="section-label"><span>02 / Skills</span></div>
          <h2 className="section-title">Technical Arsenal</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 560, marginBottom: 60 }}>
            Technologies I work with daily — continuously refined through production use.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
          }} className="skills-grid">
            {/* Core Skills */}
            <div>
              <div style={{
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: 24,
              }}>
                ▶ Core application stack
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {skills.core.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i} isVisible={isVisible} />
                ))}
              </div>
            </div>

            {/* Secondary Skills */}
            <div>
              <div style={{
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--accent-2)',
                marginBottom: 24,
              }}>
                ▶ Platform, data & backend
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {skills.secondary.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i + 6} isVisible={isVisible} />
                ))}
              </div>
            </div>
          </div>

          {/* Tools tags */}
          <div style={{ marginTop: 60 }}>
            <div style={{
              fontSize: 12,
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 16,
            }}>Also proficient with</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {skills.tools.map((tool, i) => (
                <span
                  key={tool}
                  className="tag"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transition: `opacity 0.3s ease ${0.5 + i * 0.05}s`,
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
