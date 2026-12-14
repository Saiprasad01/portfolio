import { useScrollReveal } from '../../hooks';
import { personalInfo } from '../../data/portfolio';
import { MapPin, Calendar, Code2, MessageSquare, Zap, Trophy } from 'lucide-react';

const funFacts = [
  { icon: Code2, label: "Daily active users served", value: "4M+" },
  { icon: MessageSquare, label: "RabbitMQ messages / min", value: "500K+" },
  { icon: Zap, label: "Reduction in API response time", value: "50%" },
  { icon: Trophy, label: "DSA problems solved", value: "500+" },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="about" className="section">
      <div className="grid-bg" />
      <div className="container">
        <div
          ref={ref}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'none' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          <div className="section-label">
            <span>01 / About Me</span>
          </div>
          <h2 className="section-title">Crafting experiences,<br />not just code</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            marginTop: 60,
            alignItems: 'start',
          }} className="about-grid">
            {/* Left: Bio + facts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <p style={{ fontSize: 17, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
                {personalInfo.bio}
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
                {personalInfo.bio2}
              </p>

              {/* Meta info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-secondary)', fontSize: 14 }}>
                  <MapPin size={15} style={{ color: 'var(--accent)' }} />
                  {personalInfo.location}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-secondary)', fontSize: 14 }}>
                  <Calendar size={15} style={{ color: 'var(--accent)' }} />
                  B.Tech CSE — IIIT Surat (2019–2023)
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={`mailto:${personalInfo.email}`} className="btn btn-primary" style={{ fontSize: 13 }}>
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right: Fun cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Fun fact grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
              }}>
                {funFacts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className="card"
                    style={{
                      padding: '24px',
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'none' : 'translateY(20px)',
                      transition: `all 0.6s ease ${0.1 + i * 0.1}s`,
                    }}
                  >
                    <fact.icon size={20} style={{ color: 'var(--accent)', marginBottom: 12 }} />
                    <div style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-mono)',
                      marginBottom: 4,
                    }}>{fact.value}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>{fact.label}</div>
                  </div>
                ))}
              </div>

              {/* Currently working on */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 16,
                  fontSize: 13,
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent)',
                }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80' }} />
                  Currently working on
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    "High-throughput backend and distributed systems",
                    "Agentic AI, RAG, and enterprise integrations",
                    "Real-time voice and text experiences",
                    "Performance and reliability at scale",
                  ].map(item => (
                    <div key={item} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      fontSize: 13, color: 'var(--text-secondary)',
                    }}>
                      <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>→</span>
                      {item}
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
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
