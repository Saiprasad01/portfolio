import { useState } from 'react';
import { Palette, X } from 'lucide-react';
import { useAccentColor } from '../../hooks';

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const { accentIdx, setAccent, colors } = useAccentColor();

  return (
    <div style={{
      position: 'fixed',
      right: open ? 0 : -120,
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 500,
      transition: 'right 0.3s cubic-bezier(0.4,0,0.2,1)',
      display: 'flex',
      alignItems: 'stretch',
    }}>
      {/* Toggle Tab */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: 36,
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRight: open ? 'none' : '1px solid var(--border)',
          borderRadius: open ? '12px 0 0 12px' : '12px',
          cursor: 'pointer',
          color: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px 8px',
          transition: 'all 0.2s',
        }}
        title="Theme Customizer"
      >
        {open ? <X size={14} /> : <Palette size={14} />}
      </button>

      {/* Panel */}
      <div style={{
        width: 120,
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderLeft: 'none',
        borderRadius: '0 0 0 0',
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}>
        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Accent
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {colors.map((color, i) => (
            <button
              key={color.name}
              onClick={() => setAccent(i)}
              title={color.name}
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: color.value,
                border: i === accentIdx ? '2px solid var(--text-primary)' : '2px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                transform: i === accentIdx ? 'scale(1.2)' : 'scale(1)',
                outline: 'none',
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 4 }}>
          {colors[accentIdx].name}
        </div>
      </div>
    </div>
  );
}
