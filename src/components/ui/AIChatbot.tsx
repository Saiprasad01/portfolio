import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AUTOMATED_ANSWERS: Record<string, string> = {
  "what's your tech stack?":
    "Sai's tech stack spans React.js, Next.js, Angular, and TypeScript on the frontend; Node.js, Express.js, Python, and FastAPI on the backend; and MongoDB, PostgreSQL, Redis, RabbitMQ, Docker, Kubernetes, and GCP for data and infrastructure. He also builds agentic AI applications with LangChain, LangGraph, RAG, MCP, LLM APIs, vector databases, and STT/TTS.",
  "tell me about jiotv+ work":
    "At Jio Platforms, Sai built and scaled JioTV+ microservices for search, playback, recommendations, metadata, and user services serving 4M+ daily active users with 99.9% uptime. The platform handles 10M+ search requests per day and 100K+ Continue Watching requests per second. He also improved API response times by 50% through Redis caching, database indexing, and query optimization.",
  "what's your experience level?":
    "Sai is a Full Stack Engineer with 3+ years of experience, working at Jio Platforms Limited since October 2023. He has production experience across frontend, backend, distributed systems, real-time applications, and agentic AI, and has solved 500+ DSA problems.",
  "are you open to work?":
    "Sai is open to discussing relevant Full Stack, backend, distributed systems, or agentic AI opportunities. The best way to discuss role fit, availability, or a project is to reach him at ysaiprasad345@gmail.com.",
};

function getAutomatedAnswer(text: string): string | undefined {
  const normalized = text
    .toLowerCase()
    .trim()
    .replace(/[.!]+$/, '')
    .replace(/\s+/g, ' ');
  return AUTOMATED_ANSWERS[normalized];
}

const STATIC_REPLIES: Array<{ patterns: RegExp[]; reply: string }> = [
  {
    patterns: [/tech stack/i, /technology stack/i, /technologies/i],
    reply:
      "My primary stack is React.js, Next.js, Angular, TypeScript, Node.js, Express.js, Python, and FastAPI. I also work with LangChain, LangGraph, RabbitMQ, Redis, MongoDB, Cassandra, PostgreSQL, Docker, Kubernetes, GCP, REST, and gRPC.",
  },
  {
    patterns: [/jiotv/i, /jiotv\+/i],
    reply:
      "At Jio Platforms, I designed and scaled JioTV+ search, playback, recommendation, metadata, and user microservices for 4M+ daily active users with 99.9% uptime. I also supported 10M+ searches per day, 100K+ Continue Watching requests per second, and improved API response times by 50%.",
  },
  {
    patterns: [/experience level/i, /years of experience/i, /how experienced/i],
    reply:
      "I have 3+ years of professional experience as a Full Stack Engineer at Jio Platforms, along with experience across frontend, backend, distributed systems, real-time applications, and agentic AI.",
  },
  {
    patterns: [/open to work/i, /available for work/i, /looking for/i],
    reply:
      "Yes, I'm open to discussing relevant full-time, contract, and collaboration opportunities in full-stack engineering, distributed systems, and agentic AI.",
  },
];

function getStaticReply(apiMessages: Message[]): string | null {
  const lastUserMessage = [...apiMessages].reverse().find(message => message.role === 'user');
  if (!lastUserMessage) return null;

  return (
    STATIC_REPLIES.find(({ patterns }) =>
      patterns.some(pattern => pattern.test(lastUserMessage.content)),
    )?.reply ?? null
  );
}

async function fetchAssistantReply(apiMessages: Message[]): Promise<string> {
  const staticReply = getStaticReply(apiMessages);
  return (
    staticReply ??
    "I can share Sai's tech stack, JioTV+ work, experience level, and work availability. Choose one of the quick questions below."
  );
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Sai's portfolio assistant. Ask me about his experience, skills, or projects! 👋"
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
    const automatedAnswer = getAutomatedAnswer(text);

    if (automatedAnswer) {
      setMessages(m => [...m, { role: 'assistant', content: automatedAnswer }]);
      setLoading(false);
      return;
    }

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
        title="Chat with Sai's assistant"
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
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Sai's Portfolio Assistant</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-muted)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }} />
                Online · Portfolio Assistant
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
                  onClick={() => {
                    const conversation = [...messages, { role: 'user' as const, content: s }];
                    setMessages(conversation);
                    setLoading(true);

                    const automatedAnswer = getAutomatedAnswer(s);
                    if (automatedAnswer) {
                      setMessages(m => [...m, { role: 'assistant', content: automatedAnswer }]);
                      setLoading(false);
                      return;
                    }

                    fetchAssistantReply(conversation)
                      .then(reply => setMessages(m => [...m, { role: 'assistant', content: reply }]))
                      .catch(() => setMessages(m => [...m, {
                        role: 'assistant',
                        content: 'Oops! I could not load that answer. Please try again.',
                      }]))
                      .finally(() => setLoading(false));
                  }}
                  style={{
                    padding: '5px 10px', borderRadius: 50,
                    background: 'var(--accent-glow)', border: '1px solid var(--border-accent)',
                    color: 'var(--accent)', cursor: 'pointer',
                    fontSize: 11, fontFamily: 'var(--font-mono)',
                    transition: 'all 0.2s',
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
