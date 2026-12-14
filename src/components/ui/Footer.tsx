import { personalInfo } from '../../data/portfolio';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      padding: '48px 0 32px',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-primary)',
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 24,
          marginBottom: 32,
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--gradient-1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 800, color: '#080c14',
            }}>SP</div>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: 14 }}>
                {personalInfo.shortName}
              </div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {personalInfo.role}
              </div>
            </div>
          </div>

          {/* Nav */}
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  fontSize: 13,
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--accent)'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-muted)'}
              >{item}</a>
            ))}
          </div>

          {/* Socials + Back to top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {[
              { icon: Github, href: personalInfo.github },
              ...(personalInfo.linkedin ? [{ icon: Linkedin, href: personalInfo.linkedin }] : []),
              { icon: Mail, href: `mailto:${personalInfo.email}` },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-muted)', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                }}
              >
                <Icon size={15} />
              </a>
            ))}

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              style={{
                width: 36, height: 36, borderRadius: 8,
                background: 'var(--accent-glow)', border: '1px solid var(--border-accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--accent)', cursor: 'pointer',
                transition: 'all 0.2s',
                marginLeft: 4,
              }}
              title="Back to top"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: 24,
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Yerubanti Sai Prasad. All rights reserved.
          </span>
          <span style={{
            fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', gap: 5,
          }}>
            Built with React + TypeScript + Vite
            <Heart size={11} style={{ color: 'var(--accent)' }} fill="currentColor" />
          </span>
        </div>
      </div>
    </footer>
  );
}
