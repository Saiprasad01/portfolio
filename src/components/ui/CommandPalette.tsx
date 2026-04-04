import { useState, useEffect, useRef } from 'react';
import { Hash, ExternalLink, Mail, Github, Linkedin, Moon, Sun, Code, User, Briefcase, BookOpen, Gamepad2 } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const commands = [
  { id: 'hero', label: 'Go to Hero', icon: Hash, category: 'Navigate', action: () => { document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'about', label: 'Go to About', icon: User, category: 'Navigate', action: () => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'skills', label: 'Go to Skills', icon: Code, category: 'Navigate', action: () => { document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'projects', label: 'Go to Projects', icon: Briefcase, category: 'Navigate', action: () => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'exp', label: 'Go to Experience', icon: BookOpen, category: 'Navigate', action: () => { document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'playground', label: 'Go to Playground', icon: Gamepad2, category: 'Navigate', action: () => { document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'contact', label: 'Go to Contact', icon: Mail, category: 'Navigate', action: () => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); } },
  { id: 'theme', label: 'Toggle Dark / Light Mode', icon: Moon, category: 'Preferences', action: null },
  { id: 'github', label: 'Open GitHub', icon: Github, category: 'Links', action: () => window.open('https://github.com', '_blank') },
  { id: 'linkedin', label: 'Open LinkedIn', icon: Linkedin, category: 'Links', action: () => window.open('https://linkedin.com', '_blank') },
  { id: 'email', label: 'Send Email', icon: Mail, category: 'Links', action: () => window.open('mailto:ysaiprasad345@gmail.com') },
  { id: 'resume', label: 'Download Resume', icon: ExternalLink, category: 'Links', action: () => window.open('/resume.pdf', '_blank') },
];

export default function CommandPalette({ isOpen, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const execute = (cmd: typeof commands[number]) => {
    if (cmd.id === 'theme') {
      onToggleTheme();
    } else if (cmd.action) {
      cmd.action();
    }
    onClose();
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      execute(filtered[activeIdx]);
    }
  };

  if (!isOpen) return null;

  // Group by category
  const grouped: Record<string, typeof commands> = {};
  filtered.forEach(c => {
    if (!grouped[c.category]) grouped[c.category] = [];
    grouped[c.category].push(c);
  });

  let globalIdx = 0;

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div className="cmd-palette" onClick={e => e.stopPropagation()} style={{ animation: 'fadeInUp 0.2s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 20px', borderBottom: '1px solid var(--border)' }}>
          <span style={{ color: 'var(--accent)', marginRight: 12, fontFamily: 'var(--font-mono)', fontSize: 18 }}>›</span>
          <input
            ref={inputRef}
            className="cmd-input"
            style={{ padding: '20px 0', border: 'none' }}
            placeholder="Type a command or search..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>

        <div style={{ maxHeight: 360, overflowY: 'auto', padding: '8px 0' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              No commands found
            </div>
          ) : (
            Object.entries(grouped).map(([cat, items]) => (
              <div key={cat}>
                <div style={{
                  padding: '8px 24px 4px',
                  fontSize: 10,
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}>
                  {cat}
                </div>
                {items.map(cmd => {
                  const Icon = cmd.id === 'theme' && theme === 'dark' ? Sun : cmd.icon;
                  const isActive = globalIdx++ === activeIdx;
                  return (
                    <div
                      key={cmd.id}
                      className={`cmd-item ${isActive ? 'active' : ''}`}
                      onClick={() => execute(cmd)}
                    >
                      <Icon size={15} />
                      <span>{cmd.label}</span>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div style={{
          padding: '12px 24px',
          borderTop: '1px solid var(--border)',
          display: 'flex', gap: 20,
          fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)',
        }}>
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
