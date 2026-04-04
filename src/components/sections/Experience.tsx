import { useScrollReveal } from '../../hooks';
import { experience, education } from '../../data/portfolio';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      <div className="container">
        <div ref={ref} style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'none' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label"><span>04 / Experience</span></div>
          <h2 className="section-title">Career Journey</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            marginTop: 60,
          }} className="exp-grid">
            {/* Work Experience */}
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32,
                fontSize: 13, fontFamily: 'var(--font-mono)',
                color: 'var(--accent)',
              }}>
                <Briefcase size={15} />
                Work Experience
              </div>

              <div className="timeline">
                {experience.map((exp, i) => (
                  <div
                    key={exp.id}
                    className="timeline-item"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'none' : 'translateX(-20px)',
                      transition: `all 0.6s ease ${i * 0.15}s`,
                    }}
                  >
                    {/* Company header */}
                    <div style={{ marginBottom: 12 }}>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '4px 12px', borderRadius: 50,
                        background: exp.color + '15',
                        border: `1px solid ${exp.color}30`,
                        fontSize: 11, fontFamily: 'var(--font-mono)', color: exp.color,
                        marginBottom: 8,
                      }}>
                        {exp.period}
                      </div>
                      <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                        {exp.role}
                      </h3>
                      <div style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 600 }}>
                        {exp.company} · {exp.location}
                      </div>
                    </div>

                    {/* Highlights */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                      {exp.highlights.map((h, j) => (
                        <div key={j} style={{
                          display: 'flex', gap: 10, alignItems: 'flex-start',
                          fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)',
                        }}>
                          <CheckCircle2 size={14} style={{ color: exp.color, marginTop: 2, flexShrink: 0 }} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {exp.tech.map(t => (
                        <span key={t} style={{
                          padding: '3px 10px', borderRadius: 50,
                          fontSize: 11, fontFamily: 'var(--font-mono)',
                          background: exp.color + '12',
                          color: exp.color,
                          border: `1px solid ${exp.color}25`,
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32,
                fontSize: 13, fontFamily: 'var(--font-mono)',
                color: 'var(--accent-2)',
              }}>
                <GraduationCap size={15} />
                Education
              </div>

              <div className="timeline">
                {education.map((edu, i) => (
                  <div
                    key={i}
                    className="timeline-item"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'none' : 'translateX(-20px)',
                      transition: `all 0.6s ease ${i * 0.15 + 0.3}s`,
                    }}
                  >
                    <div style={{
                      display: 'inline-flex', alignItems: 'center',
                      padding: '4px 12px', borderRadius: 50,
                      background: 'var(--accent-2-glow)',
                      border: '1px solid rgba(79,142,247,0.3)',
                      fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent-2)',
                      marginBottom: 8,
                    }}>{edu.period}</div>

                    <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                      {edu.degree}
                    </h3>
                    <div style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 4 }}>
                      {edu.institution}
                    </div>
                    <div style={{
                      fontSize: 13, fontFamily: 'var(--font-mono)',
                      color: 'var(--accent)', marginBottom: 12,
                    }}>
                      CGPA: {edu.cgpa} / 10
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {edu.highlights.map((h, j) => (
                        <div key={j} style={{
                          display: 'flex', gap: 8, alignItems: 'flex-start',
                          fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6,
                        }}>
                          <span style={{ color: 'var(--accent-2)' }}>→</span>
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* GitHub stats card */}
              <div className="card" style={{ padding: 24, marginTop: 32 }}>
                <div style={{
                  fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent)',
                  marginBottom: 16, letterSpacing: '0.1em',
                }}>▶ GitHub Activity</div>
                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                  {[
                    { label: 'Repos', value: '24' },
                    { label: 'Followers', value: '87' },
                    { label: 'Stars', value: '142' },
                  ].map(stat => (
                    <div key={stat.label} style={{ textAlign: 'center' }}>
                      <div style={{
                        fontSize: 26, fontWeight: 800,
                        fontFamily: 'var(--font-mono)', color: 'var(--text-primary)',
                      }}>{stat.value}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
