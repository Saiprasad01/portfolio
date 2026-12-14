import { useState, useCallback } from 'react';
import { useScrollReveal } from '../../hooks';
import { personalInfo } from '../../data/portfolio';
import { Mail, MapPin, Phone, Send, Github, Linkedin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    // Simulate sending (integrate EmailJS here)
    await new Promise(r => setTimeout(r, 1800));
    setStatus('sent');
    setTimeout(() => {
      setStatus('idle');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  }, [form]);

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 10,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-display)',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      {/* Orb */}
      <div className="orb" style={{ width: 500, height: 500, background: 'var(--accent-2)', bottom: '-20%', right: '-5%', animation: 'pulse-glow 7s ease-in-out infinite' }} />

      <div className="container">
        <div ref={ref} style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'none' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label"><span>06 / Contact</span></div>
          <h2 className="section-title">Let's Build Something</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 560, marginBottom: 60 }}>
            For full-stack roles, backend and infrastructure challenges, or a conversation about software engineering, get in touch.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.6fr',
            gap: 60,
            position: 'relative',
            zIndex: 1,
          }} className="contact-grid">
            {/* Left: Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                  { icon: MapPin, label: 'Location', value: personalInfo.location, href: '#' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="card"
                    style={{
                      padding: '18px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      textDecoration: 'none',
                    }}
                  >
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: 'var(--accent-glow)',
                      border: '1px solid var(--border-accent)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={16} style={{ color: 'var(--accent)' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{value}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social links */}
              <div>
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
                  Find me online
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[
                    { icon: Github, href: personalInfo.github, label: 'GitHub' },
                    ...(personalInfo.linkedin ? [{ icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' }] : []),
                    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                      style={{ padding: '10px 16px', fontSize: 13 }}
                    >
                      <Icon size={14} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="card" style={{ padding: '36px' }}>
              {status === 'sent' ? (
                <div style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  height: '100%', gap: 16, padding: '40px 0',
                }}>
                  <CheckCircle size={48} style={{ color: 'var(--accent)' }} />
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: 14 }}>
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                    <div>
                      <label style={{ display: 'block', fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6, letterSpacing: '0.05em' }}>
                        YOUR NAME *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Sai Prasad"
                        required
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                        onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6, letterSpacing: '0.05em' }}>
                        EMAIL ADDRESS *
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                        onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6, letterSpacing: '0.05em' }}>
                      SUBJECT
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Job opportunity / Project collaboration / Just saying hi"
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6, letterSpacing: '0.05em' }}>
                      MESSAGE *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, opportunity, or just say hello..."
                      required
                      rows={5}
                      style={{ ...inputStyle, resize: 'vertical' as const, minHeight: 120 }}
                      onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-start', fontSize: 14, opacity: status === 'sending' ? 0.7 : 1 }}
                  >
                    {status === 'sending' ? (
                      <>
                        <span style={{ animation: 'spin-slow 1s linear infinite', display: 'inline-block' }}>◌</span>
                        Sending...
                      </>
                    ) : (
                      <><Send size={14} /> Send Message</>
                    )}
                  </button>
                  <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                    * To enable real email sending, integrate EmailJS with your credentials in Contact.tsx
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
