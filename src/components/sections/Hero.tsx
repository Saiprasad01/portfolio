import { useEffect, useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Github, Linkedin, Mail, Download, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/portfolio';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; alpha: number }> = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,232,199,${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(99,232,199,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId); };
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Canvas particles */}
      <canvas ref={canvasRef} style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6,
      }} />

      {/* Grid bg */}
      <div className="grid-bg" />

      {/* Orbs */}
      <div className="orb" style={{ width: 600, height: 600, background: 'var(--accent)', top: '10%', left: '-10%', animation: 'pulse-glow 6s ease-in-out infinite' }} />
      <div className="orb" style={{ width: 400, height: 400, background: 'var(--accent-2)', bottom: '5%', right: '0%', animation: 'pulse-glow 8s ease-in-out infinite 2s' }} />

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 24,
          maxWidth: 800,
          animation: 'fadeInUp 0.8s ease both',
        }}>
          {/* Status badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 16px',
            borderRadius: 50,
            background: 'rgba(99,232,199,0.08)',
            border: '1px solid rgba(99,232,199,0.2)',
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 8px #4ade80',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--accent)',
              letterSpacing: '0.05em',
            }}>Available for new opportunities</span>
          </div>

          {/* Name */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              color: 'var(--text-muted)',
              marginBottom: 8,
              letterSpacing: '0.1em',
            }}>
              &lt;hello world /&gt;
            </div>
            <h1 style={{
              fontSize: 'clamp(40px, 7vw, 80px)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--text-secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Yerubanti<br />
              <span style={{
                background: 'var(--gradient-1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Sai Prasad</span>
            </h1>
          </div>

          {/* Typing role */}
          <div style={{
            fontSize: 'clamp(18px, 2.5vw, 24px)',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}>
            <Terminal size={20} style={{ color: 'var(--accent)' }} />
            <TypeAnimation
              sequence={[
                'Software Engineer', 2000,
                'Full-Stack Developer', 2000,
                'React & Node.js', 2000,
                'APIs & Distributed Systems', 2000,
                'TypeScript', 2000,
              ]}
              repeat={Infinity}
              style={{ color: 'var(--accent)' }}
            />
          </div>

          {/* Bio */}
          <p style={{
            fontSize: 16,
            lineHeight: 1.8,
            color: 'var(--text-secondary)',
            maxWidth: 560,
          }}>
            {personalInfo.bio}
          </p>

          {/* Stats */}
          <div style={{
            display: 'flex',
            gap: 32,
            flexWrap: 'wrap',
            padding: '20px 0',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            width: '100%',
          }}>
            {personalInfo.stats.map(stat => (
              <div key={stat.label}>
                <div style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)',
                }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowDown size={14} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get In Touch
            </a>
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            {[
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:ysaiprasad345@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                style={{
                  width: 40, height: 40,
                  borderRadius: 10,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--accent-glow)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)';
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        color: 'var(--text-muted)',
        fontSize: 11,
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.1em',
        animation: 'float 3s ease-in-out infinite',
      }}>
        <span>scroll</span>
        <ArrowDown size={14} />
      </div>
    </section>
  );
}
