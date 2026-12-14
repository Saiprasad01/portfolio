import { useScrollReveal } from '../../hooks';
import { skills } from '../../data/portfolio';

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
            Technologies and engineering foundations used across production products and personal projects.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
          }} className="skills-grid">
            {skills.categories.map((category, index) => (
              <div key={category.name} className="card" style={{
                padding: 24,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'none' : 'translateY(20px)',
                transition: `all 0.5s ease ${index * 0.08}s`,
              }}>
              <div style={{
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: index % 2 === 0 ? 'var(--accent)' : 'var(--accent-2)',
                marginBottom: 24,
              }}>
                {category.name}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {category.skills.map(skill => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .skills-grid { align-items: stretch; }
      `}</style>
    </section>
  );
}
