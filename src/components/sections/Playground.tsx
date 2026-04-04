import { useState, useRef, useEffect } from 'react';
import { useScrollReveal } from '../../hooks';
import { Plus, Trash2, CheckCircle, Cloud, Calculator, StickyNote } from 'lucide-react';

// ─── Todo App ────────────────────────────────────────────────────────────────
function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn TypeScript generics', done: true },
    { id: 2, text: 'Build portfolio with React', done: true },
    { id: 3, text: 'Master Next.js App Router', done: false },
  ]);
  const [input, setInput] = useState('');

  const add = () => {
    if (!input.trim()) return;
    setTodos(t => [...t, { id: Date.now(), text: input.trim(), done: false }]);
    setInput('');
  };

  return (
    <div className="playground-app">
      <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--accent)', marginBottom: 16 }}>
        // todo_list.tsx
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Add a task..."
          style={{
            flex: 1, padding: '8px 12px', borderRadius: 8,
            background: 'var(--bg-primary)', border: '1px solid var(--border)',
            color: 'var(--text-primary)', fontFamily: 'var(--font-mono)',
            fontSize: 12, outline: 'none',
          }}
        />
        <button onClick={add} className="btn btn-primary" style={{ padding: '8px 12px' }}>
          <Plus size={14} />
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {todos.map(t => (
          <div key={t.id} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
            borderRadius: 8, background: 'var(--bg-primary)',
            border: `1px solid ${t.done ? 'var(--accent)' : 'var(--border)'}`,
            opacity: t.done ? 0.6 : 1, transition: 'all 0.2s',
          }}>
            <button
              onClick={() => setTodos(ts => ts.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <CheckCircle size={15} style={{ color: t.done ? 'var(--accent)' : 'var(--text-muted)' }} />
            </button>
            <span style={{
              flex: 1, fontSize: 12, fontFamily: 'var(--font-mono)',
              color: 'var(--text-secondary)', textDecoration: t.done ? 'line-through' : 'none',
            }}>{t.text}</span>
            <button
              onClick={() => setTodos(ts => ts.filter(x => x.id !== t.id))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0 }}
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
        {todos.filter(t => t.done).length}/{todos.length} completed
      </div>
    </div>
  );
}

// ─── Calculator ───────────────────────────────────────────────────────────────
function CalcApp() {
  const [display, setDisplay] = useState('0');
  const [expr, setExpr] = useState('');

  const handleKey = (k: string) => {
    if (k === 'C') { setDisplay('0'); setExpr(''); return; }
    if (k === '=') {
      try {
        // Safe eval via Function
        const result = Function('"use strict"; return (' + expr + ')')();
        setDisplay(String(parseFloat(result.toFixed(10))));
        setExpr(String(result));
      } catch { setDisplay('Err'); setExpr(''); }
      return;
    }
    if (k === '⌫') {
      const next = expr.slice(0, -1) || '0';
      setExpr(next === '0' ? '' : next);
      setDisplay(next || '0');
      return;
    }
    const next = (expr === '0' || expr === '') && !isNaN(Number(k)) ? k : expr + k;
    setExpr(next);
    setDisplay(next);
  };

  const keys = ['C', '⌫', '%', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='];

  return (
    <div className="playground-app" style={{ gap: 0 }}>
      <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--accent)', marginBottom: 12 }}>
        // calculator.ts
      </div>
      <div style={{
        background: 'var(--bg-primary)', borderRadius: 8, padding: '12px 16px',
        fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700,
        color: 'var(--text-primary)', textAlign: 'right' as const, marginBottom: 12,
        border: '1px solid var(--border)', minHeight: 48,
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        overflow: 'hidden',
      }}>
        {display.length > 10 ? display.slice(-10) : display}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, flex: 1 }}>
        {keys.map(k => (
          <button
            key={k}
            onClick={() => handleKey(k)}
            style={{
              padding: '10px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: k === '=' ? 'var(--accent)' : k === 'C' ? 'rgba(247,99,199,0.15)' :
                         ['+','-','*','/'].includes(k) ? 'var(--accent-glow)' : 'var(--bg-primary)',
              color: k === '=' ? 'var(--bg-primary)' : ['+','-','*','/'].includes(k) ? 'var(--accent)' : 'var(--text-primary)',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              fontWeight: 600,
              transition: 'all 0.15s',
              gridColumn: k === '0' ? 'span 2' : undefined,
            }}
          >{k}</button>
        ))}
      </div>
    </div>
  );
}

// ─── Notes App ────────────────────────────────────────────────────────────────
function NotesApp() {
  const [notes, setNotes] = useState([
    { id: 1, title: 'React Patterns', content: 'Compound components, render props, custom hooks...', color: '#63e8c7' },
    { id: 2, title: 'TS Tips', content: 'Use satisfies, template literal types, infer keyword...', color: '#4f8ef7' },
  ]);
  const [selected, setSelected] = useState(1);
  const note = notes.find(n => n.id === selected)!;

  return (
    <div className="playground-app" style={{ flexDirection: 'row', gap: 0 }}>
      {/* Sidebar */}
      <div style={{
        width: 140, borderRight: '1px solid var(--border)',
        padding: '0 0 0 0', display: 'flex', flexDirection: 'column', gap: 0,
        overflowY: 'auto',
      }}>
        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent)', padding: '0 12px 8px', letterSpacing: '0.1em' }}>
          NOTES
        </div>
        {notes.map(n => (
          <div
            key={n.id}
            onClick={() => setSelected(n.id)}
            style={{
              padding: '10px 12px', cursor: 'pointer',
              background: n.id === selected ? 'var(--accent-glow)' : 'transparent',
              borderLeft: `2px solid ${n.id === selected ? n.color : 'transparent'}`,
              transition: 'all 0.2s',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{n.title}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>
              {n.content}
            </div>
          </div>
        ))}
        <button
          onClick={() => {
            const id = Date.now();
            setNotes(ns => [...ns, { id, title: 'New Note', content: '', color: '#a78bfa' }]);
            setSelected(id);
          }}
          style={{
            margin: '8px', padding: '8px', borderRadius: 6,
            background: 'var(--bg-primary)', border: '1px solid var(--border)',
            cursor: 'pointer', fontSize: 11, color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}
        >
          <Plus size={11} /> Note
        </button>
      </div>

      {/* Editor */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <input
          value={note.title}
          onChange={e => setNotes(ns => ns.map(n => n.id === selected ? { ...n, title: e.target.value } : n))}
          style={{
            background: 'none', border: 'none', borderBottom: '1px solid var(--border)',
            padding: '12px 14px', fontFamily: 'var(--font-display)', fontSize: 14,
            fontWeight: 700, color: 'var(--text-primary)', outline: 'none',
          }}
        />
        <textarea
          value={note.content}
          onChange={e => setNotes(ns => ns.map(n => n.id === selected ? { ...n, content: e.target.value } : n))}
          style={{
            flex: 1, background: 'none', border: 'none', padding: '12px 14px',
            fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)',
            resize: 'none', outline: 'none', lineHeight: 1.7,
          }}
        />
      </div>
    </div>
  );
}

// ─── Playground Section ───────────────────────────────────────────────────────
const apps = [
  { id: 'todo', label: 'Todo List', icon: CheckCircle, component: TodoApp },
  { id: 'calc', label: 'Calculator', icon: Calculator, component: CalcApp },
  { id: 'notes', label: 'Notes', icon: StickyNote, component: NotesApp },
];

export default function Playground() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [activeApp, setActiveApp] = useState('todo');
  const ActiveApp = apps.find(a => a.id === activeApp)!.component;

  return (
    <section id="playground" className="section">
      <div className="container">
        <div ref={ref} style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'none' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label"><span>05 / Playground</span></div>
          <h2 className="section-title">Developer Playground</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 560, marginBottom: 40 }}>
            Mini apps built right in this page — fully interactive and functional.
          </p>

          <div style={{ maxWidth: 700 }}>
            {/* App switcher */}
            <div style={{
              display: 'flex', gap: 8, marginBottom: 16,
              background: 'var(--bg-secondary)', padding: 6,
              borderRadius: 12, border: '1px solid var(--border)',
              width: 'fit-content',
            }}>
              {apps.map(app => (
                <button
                  key={app.id}
                  onClick={() => setActiveApp(app.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '8px 16px', borderRadius: 8,
                    background: activeApp === app.id ? 'var(--accent-glow)' : 'transparent',
                    border: `1px solid ${activeApp === app.id ? 'var(--accent)' : 'transparent'}`,
                    color: activeApp === app.id ? 'var(--accent)' : 'var(--text-secondary)',
                    cursor: 'pointer', fontSize: 13, fontWeight: 500,
                    transition: 'all 0.2s',
                  }}
                >
                  <app.icon size={13} />
                  {app.label}
                </button>
              ))}
            </div>

            {/* Window chrome */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: 16, overflow: 'hidden',
            }}>
              <div style={{
                padding: '12px 16px',
                borderBottom: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.02)',
              }}>
                {['#ff5f56', '#ffbd2e', '#27c93f'].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                ))}
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11,
                  color: 'var(--text-muted)', marginLeft: 8,
                }}>playground/{activeApp}.tsx</span>
              </div>
              <div style={{ padding: '20px' }}>
                <ActiveApp />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
