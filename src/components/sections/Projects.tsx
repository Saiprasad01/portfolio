import { useState, useCallback } from 'react';
import { useScrollReveal } from '../../hooks';
import { projects } from '../../data/portfolio';
import { ExternalLink, Github, X, Zap } from 'lucide-react';

interface Project {
  id: number; title: string; description: string; longDescription: string;
  tech: string[]; image: string; color: string; impact: string; category: string;
  github?: string; live?: string;
}

function ProjectCard({ project, idx, onClick }: { project: Project; idx: number; onClick: () => void }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className="card"
      onClick={onClick}
      data-cursor="pointer"
      style={{
        padding: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : 'translateY(40px)',
        transition: `all 0.6s ease ${idx * 0.1}s`,
        position: 'relative',
      }}
    >
      {/* Top bar color */}
      <div style={{ height: 3, background: project.color, width: '100%' }} />

      <div style={{ padding: '28px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 48, height: 48,
              borderRadius: 12,
              background: project.color + '20',
              border: `1px solid ${project.color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22,
            }}>{project.image}</div>
            <div>
              <span style={{
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
                color: project.color,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>{project.category}</span>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                {project.title}
              </h3>
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            background: project.color + '15',
            border: `1px solid ${project.color}30`,
            borderRadius: 50,
            padding: '4px 10px',
            fontSize: 11,
            fontFamily: 'var(--font-mono)',
            color: project.color,
            whiteSpace: 'nowrap',
          }}>
            <Zap size={10} />
            {project.impact}
          </div>
        </div>

        <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 20 }}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {project.tech.slice(0, 4).map(t => (
            <span key={t} style={{
              padding: '3px 10px',
              borderRadius: 50,
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              background: 'var(--border)',
              color: 'var(--text-muted)',
            }}>{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span style={{ padding: '3px 10px', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Hover hint */}
        <div style={{
          marginTop: 16,
          fontSize: 11,
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <ExternalLink size={11} />
          Click for details
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ animation: 'fadeInUp 0.3s ease' }}>
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute' as const, top: 20, right: 20,
            width: 36, height: 36,
            borderRadius: 8, background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            cursor: 'pointer', color: 'var(--text-secondary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div style={{ height: 4, background: project.color, borderRadius: 2, marginBottom: 24 }} />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: project.color + '20',
            border: `1px solid ${project.color}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26,
          }}>{project.image}</div>
          <div>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: project.color, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {project.category}
            </span>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>{project.title}</h3>
          </div>
        </div>

        {/* Impact badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: project.color + '15',
          border: `1px solid ${project.color}30`,
          borderRadius: 50, padding: '6px 14px',
          fontSize: 12, fontFamily: 'var(--font-mono)', color: project.color,
          marginBottom: 20,
        }}>
          <Zap size={12} /> {project.impact}
        </div>

        <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 24 }}>
          {project.longDescription}
        </p>

        {/* Tech stack */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            Tech Stack
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {project.tech.map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Actions */}
        {(project.github || project.live) && (
          <div style={{ display: 'flex', gap: 12 }}>
            {project.github && (
              <a href={project.github} className="btn btn-ghost" style={{ fontSize: 13 }}>
                <Github size={14} /> View Code
              </a>
            )}
            {project.live && (
              <a href={project.live} className="btn btn-primary" style={{ fontSize: 13 }}>
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, isVisible } = useScrollReveal(0.05);
  const [selected, setSelected] = useState<Project | null>(null);

  const openModal = useCallback((p: Project) => setSelected(p), []);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={ref} style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'none' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label"><span>03 / Projects</span></div>
          <h2 className="section-title">What I've Built</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 560, marginBottom: 60 }}>
            Selected production work from Jio Platforms and personal projects — click any card for details.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 24,
          }}>
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} idx={i} onClick={() => openModal(p)} />
            ))}
          </div>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </section>
  );
}
