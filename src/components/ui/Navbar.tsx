import { useState, useEffect } from 'react';
import { Moon, Sun, Terminal } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCmd: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Playground', href: '#playground' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenCmd }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      // Update active section
      const sections = navLinks.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 40px',
        background: scrolled ? 'rgba(8,12,20,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'all 0.4s ease',
        justifyContent: 'space-between',
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--gradient-1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 800, color: '#080c14',
            fontFamily: 'var(--font-display)',
          }}>SP</div>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            color: 'var(--text-secondary)',
            display: window.innerWidth < 768 ? 'none' : 'block',
          }}>sai_prasad</span>
        </div>
      </a>

      {/* Nav Links — desktop */}
      <div style={{
        display: 'flex', gap: 4,
      }} className="nav-links-desktop">
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            style={{
              padding: '8px 16px',
              borderRadius: 50,
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 500,
              color: active === link.href.slice(1) ? 'var(--accent)' : 'var(--text-secondary)',
              background: active === link.href.slice(1) ? 'var(--accent-glow)' : 'transparent',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.color = active === link.href.slice(1) ? 'var(--accent)' : 'var(--text-secondary)';
            }}
          >{link.label}</a>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* CMD K button */}
        <button
          onClick={onOpenCmd}
          className="btn btn-ghost"
          style={{ padding: '8px 14px', fontSize: 12, gap: 6 }}
          title="Command Palette (⌘K)"
        >
          <Terminal size={14} />
          <span style={{ fontFamily: 'var(--font-mono)' }}>⌘K</span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={onToggleTheme}
          style={{
            width: 40, height: 40, borderRadius: 50,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text-secondary)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
            (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
            (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
          }}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Mobile menu */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          style={{
            display: 'none',
            width: 40, height: 40, borderRadius: 8,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text-primary)',
          }}
          className="mobile-menu-btn"
        >
          <span style={{
            display: 'flex', flexDirection: 'column', gap: 4, width: 18,
          }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', height: 1.5, background: 'currentColor',
                borderRadius: 1, transition: 'all 0.3s ease',
                width: i === 1 ? '70%' : '100%',
              }} />
            ))}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: 'var(--nav-height)', left: 0, right: 0,
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 24px',
          display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: '12px 16px',
                borderRadius: 8,
                textDecoration: 'none',
                fontSize: 15,
                fontWeight: 500,
                color: 'var(--text-secondary)',
              }}
            >{link.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
