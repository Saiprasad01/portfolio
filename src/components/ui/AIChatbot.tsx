import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `You are an AI assistant embedded in Sai Prasad's developer portfolio website. 
You represent Sai Prasad — a Software Engineer with 2.5+ years of experience building end-to-end and full-stack systems at Jio Platforms.

Key facts about Sai:
- Works at Jio Platforms Limited as Software Engineer (Oct 2023–present)
- Built JioTV+ Shows & Movies module (deep linking → 30% traffic increase); owns client app, integrations, and platform concerns
- Built real-time widgets: Cricket live scorecard, Elections, Stock Market (30% STB engagement boost)
- Built AI voice chatbot with Next.js, WebSockets, Media Source API, JWT, and service integrations
- Built Reliance Corporate media intelligence platform with AI-driven Brand Analytics, APIs, and admin workflows
- Tech stack: React.js, Next.js, TypeScript, Redux, Node.js, WebSockets, REST APIs, JWT, MongoDB (where applicable)
- Education: B.Tech CSE from IIIT Surat (2019-2023), CGPA 7.45
- Location: Mumbai, India
- Email: ysaiprasad345@gmail.com

Answer questions about Sai's experience, skills, projects, and background in a friendly, professional tone. 
Position him as capable across frontend, backend, and full-stack responsibilities — not UI-only. 
Keep answers concise (2-4 sentences max). If asked something unrelated to the portfolio, politely redirect.`;

const GEMINI_MODEL = 'gemini-2.0-flash';
const GEMINI_GENERATE_PATH = `/v1beta/models/${GEMINI_MODEL}:generateContent`;

/** Dev: Vite forwards `/api/gemini` with `GEMINI_API_KEY`. Do not point `VITE_CHAT_API_BASE` at Google’s API host from the browser. */
const rawChatBase = import.meta.env.VITE_CHAT_API_BASE?.replace(/\/$/, '') ?? '';
const blockedHost = /googleapis\.com|generativelanguage/i.test(rawChatBase);
const chatApiBase = import.meta.env.DEV && blockedHost ? '' : rawChatBase || '/api/gemini';
if (import.meta.env.DEV && rawChatBase && blockedHost) {
  console.warn(
    '[AIChatbot] VITE_CHAT_API_BASE must not be generativelanguage.googleapis.com. Use the default `/api/gemini` proxy or your own backend.',
  );
}
const chatApiUrl = `${chatApiBase}${GEMINI_GENERATE_PATH}`;

/** Gemini requires `contents` to start with a `user` turn; skip leading assistant bubbles (e.g. welcome). */
function toGeminiContents(apiMessages: Message[]) {
  const trimmed = [...apiMessages];
  while (trimmed.length && trimmed[0].role === 'assistant') trimmed.shift();
  return trimmed.map(m => ({
    role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
    parts: [{ text: m.content }],
  }));
}

async function fetchAssistantReply(apiMessages: Message[]): Promise<string> {
  const response = await fetch(chatApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: toGeminiContents(apiMessages),
      generationConfig: { maxOutputTokens: 500 },
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err =
      typeof data.error?.message === 'string'
        ? data.error.message
        : typeof data.error === 'string'
          ? data.error
          : response.statusText;
    throw new Error(err || 'Request failed');
  }
  const parts = data.candidates?.[0]?.content?.parts;
  const reply = Array.isArray(parts)
    ? parts.map((p: { text?: string }) => p?.text).filter(Boolean).join('')
    : '';
  return (
    reply ||
    "I couldn't process that. Try asking about Sai's skills or experience!"
  );
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Sai's AI assistant. Ask me about his experience, skills, or projects! 👋"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: 'user', content: text };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);

    const conversation = [...messages, userMsg];

    try {
      const reply = await fetchAssistantReply(conversation);
      setMessages(m => [...m, { role: 'assistant', content: reply }]);
    } catch {
      setMessages(m => [...m, {
        role: 'assistant',
        content: "Oops! I'm having trouble connecting right now. You can reach Sai directly at ysaiprasad345@gmail.com 📧"
      }]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  const suggestions = [
    "What's your tech stack?",
    "Tell me about JioTV+ work",
    "What's your experience level?",
    "Are you open to work?",
  ];

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: 'var(--gradient-1)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(99,232,199,0.35)',
          zIndex: 4000,
          transition: 'all 0.3s ease',
          transform: open ? 'rotate(45deg) scale(0.9)' : 'scale(1)',
        }}
        title="Chat with Sai's AI"
      >
        {open ? <X size={22} color="#080c14" /> : <MessageCircle size={22} color="#080c14" />}
      </button>

      {/* Notification dot */}
      {!open && (
        <div style={{
          position: 'fixed', bottom: 84, right: 32,
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 8, padding: '6px 12px',
          fontSize: 11, fontFamily: 'var(--font-mono)',
          color: 'var(--text-secondary)',
          zIndex: 3999,
          animation: 'fadeInUp 0.5s ease 2s both',
          display: 'flex', alignItems: 'center', gap: 6,
          pointerEvents: 'none',
        }}>
          <Sparkles size={11} style={{ color: 'var(--accent)' }} />
          Ask me anything!
        </div>
      )}

      {/* Chat window */}
      {open && (
        <div style={{
          position: 'fixed',
          bottom: 100,
          right: 32,
          width: 360,
          height: 520,
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          zIndex: 4000,
          boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          animation: 'fadeInUp 0.3s ease',
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'rgba(99,232,199,0.05)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--gradient-1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Bot size={18} color="#080c14" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Sai's AI Assistant</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-muted)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }} />
                Online · Powered by Gemini
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: 'auto', padding: '16px',
            display: 'flex', flexDirection: 'column', gap: 12,
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 8,
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: msg.role === 'user' ? 'var(--accent-2-glow)' : 'var(--accent-glow)',
                  border: `1px solid ${msg.role === 'user' ? 'rgba(79,142,247,0.3)' : 'var(--border-accent)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {msg.role === 'user'
                    ? <User size={13} style={{ color: 'var(--accent-2)' }} />
                    : <Bot size={13} style={{ color: 'var(--accent)' }} />}
                </div>
                <div style={{
                  maxWidth: '80%',
                  padding: '10px 14px',
                  borderRadius: msg.role === 'user' ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
                  background: msg.role === 'user' ? 'var(--accent-2-glow)' : 'var(--bg-card)',
                  border: `1px solid ${msg.role === 'user' ? 'rgba(79,142,247,0.2)' : 'var(--border)'}`,
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                }}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'var(--accent-glow)', border: '1px solid var(--border-accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Bot size={13} style={{ color: 'var(--accent)' }} />
                </div>
                <div style={{
                  padding: '10px 14px', borderRadius: '4px 14px 14px 14px',
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  display: 'flex', gap: 4, alignItems: 'center',
                }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: 'var(--accent)',
                      animation: `pulse-glow 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestion chips */}
          {messages.length === 1 && (
            <div style={{
              padding: '0 12px 8px',
              display: 'flex', flexWrap: 'wrap', gap: 6,
            }}>
              {suggestions.map(s => (
                <button
                  key={s}
                  onClick={() => { setInput(s); setTimeout(sendMessage, 0); setInput(s); }}
                  style={{
                    padding: '5px 10px', borderRadius: 50,
                    background: 'var(--accent-glow)', border: '1px solid var(--border-accent)',
                    color: 'var(--accent)', cursor: 'pointer',
                    fontSize: 11, fontFamily: 'var(--font-mono)',
                    transition: 'all 0.2s',
                  }}
                  onMouseDown={e => {
                    e.preventDefault();
                    const val = s;
                    const conversation = [...messages, { role: 'user' as const, content: val }];
                    setMessages(conversation);
                    setLoading(true);
                    fetchAssistantReply(conversation)
                      .then(reply => setMessages(m => [...m, { role: 'assistant', content: reply }]))
                      .catch(() => setMessages(m => [...m, { role: 'assistant', content: 'Connection issue. Try again!' }]))
                      .finally(() => setLoading(false));
                  }}
                >{s}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{
            padding: '12px 16px',
            borderTop: '1px solid var(--border)',
            display: 'flex', gap: 8,
          }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              placeholder="Ask about Sai's work..."
              style={{
                flex: 1, padding: '10px 14px', borderRadius: 10,
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                color: 'var(--text-primary)', fontFamily: 'var(--font-display)',
                fontSize: 13, outline: 'none',
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              style={{
                width: 38, height: 38, borderRadius: 10,
                background: input.trim() ? 'var(--gradient-1)' : 'var(--bg-card)',
                border: '1px solid var(--border)',
                cursor: input.trim() ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              <Send size={14} color={input.trim() ? '#080c14' : 'var(--text-muted)'} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
