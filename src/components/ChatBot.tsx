import React, { useState, useEffect, useRef, type ReactNode } from 'react';
import { Sparkles, Send, X, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import './chat.css';
import { orientText, siteHost } from '../lib/hosts';
import { projects } from '../data/projects';

type Msg = { role: 'user' | 'assistant'; content: string };

const GREETING: Msg = {
  role: 'assistant',
  content: "Hi! I'm Pavan's AI twin. Ask me about his projects, skills, writing or recent development activity.",
};
const MAX_INPUT = 500;
/** Site names that exist on both hosts: the projects with a mirror, plus this portfolio. */
const SITE_NAMES = ['gowrapavan', ...projects.flatMap((p) => (p.mirror ? [new URL(p.mirror).hostname.split('.')[0]] : []))];
const STARTERS = ['What has Pavan built?', 'Is he available for freelance work?', 'How does he work with clients?', 'What is he like to work with?'];


/** Models sometimes emit narrow or non-breaking spaces and hyphens; they render as cramped words in the UI font. */
const normalise = (t: string) => t.replace(/[\u00a0\u2007\u2009\u202f]/g, ' ').replace(/[\u2010\u2011]/g, '-');

/** **bold** only. Everything else is plain text, so model or visitor text can never become markup. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') && part.endsWith('**') && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : <React.Fragment key={i}>{part}</React.Fragment>,
      )}
    </>
  );
}

const LIST_ITEM = /^\s*(?:[-*\u2022]|\d+[.)])\s+(.*)$/;

/** Paragraphs (blank-line separated), bullet lists and numbered lists, each with its own spacing. */
function Body({ text, cursor }: { text: string; cursor: boolean }) {
  const blocks: ReactNode[] = [];
  let key = 0;
  for (const chunk of normalise(text).trim().split(/\n{2,}/)) {
    let para: string[] = [];
    let list: { ordered: boolean; items: string[] } | null = null;
    const flushPara = () => { if (para.length) blocks.push(<p key={key++}>{para.map((l, i) => <React.Fragment key={i}>{i > 0 && <br />}<Inline text={l} /></React.Fragment>)}</p>); para = []; };
    const flushList = () => {
      if (!list) return;
      const items = list.items.map((it, i) => <li key={i}><Inline text={it} /></li>);
      blocks.push(list.ordered ? <ol key={key++}>{items}</ol> : <ul key={key++}>{items}</ul>);
      list = null;
    };
    for (const line of chunk.split('\n')) {
      const m = LIST_ITEM.exec(line);
      if (m) {
        flushPara();
        const ordered = /^\s*\d/.test(line);
        if (list && list.ordered !== ordered) flushList();
        if (!list) list = { ordered, items: [] };
        list.items.push(m[1]);
      } else if (line.trim()) { flushList(); para.push(line.trim()); }
    }
    flushPara();
    flushList();
  }
  return <>{blocks}{cursor && <span className="chat-caret" aria-hidden="true" />}</>;
}

const isLong = (t: string) => t.length > 420 || t.split(/\n{2,}/).length >= 3;

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<{ text: string; retryable: boolean } | null>(null);
  const [lastUserMsg, setLastUserMsg] = useState('');
  // The window grows by itself for long messages and replies; once the visitor uses the size button, their choice wins.
  const [wide, setWide] = useState(false);
  const manualSize = useRef(false);
  const grow = () => { if (!manualSize.current) setWide(true); };
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading, error]);

  useEffect(() => () => { if (typingTimer.current) clearInterval(typingTimer.current); }, []);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener('twin:open', open);
    return () => window.removeEventListener('twin:open', open);
  }, []);
  // Focus the input on open; on close, return focus to the launcher once it has been re-rendered.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
    else if (wasOpen.current) launcherRef.current?.focus();
    wasOpen.current = isOpen;
  }, [isOpen]);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const simulateTyping = (fullText: string) => {
    setIsTyping(true);
    let i = 0;
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);
    typingTimer.current = setInterval(() => {
      i += 2;
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: 'assistant', content: fullText.slice(0, i) };
        return next;
      });
      if (i >= fullText.length) {
        if (typingTimer.current) clearInterval(typingTimer.current);
        setIsTyping(false);
      }
    }, 12);
  };

  // The browser only ever talks to our own serverless endpoint. No API key exists client-side.
  const send = async (text: string, history: Msg[]) => {
    setError(null);
    setLoading(true);
    try {
      const payload = [...history, { role: 'user' as const, content: text }]
        .slice(-7)
        .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_INPUT) }));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload }),
        signal: AbortSignal.timeout(25_000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) {
        setError({ text: `You're asking quickly. Please wait ${data.retryAfter ?? 30}s and retry.`, retryable: true });
      } else if (res.status === 400 || res.status === 413) {
        setError({ text: 'That message could not be sent. Try a shorter question.', retryable: false });
      } else if (res.status === 503) {
        setError({ text: 'The AI Twin is not set up on this server yet. The site owner needs to add the GROQ_API_KEY setting.', retryable: false });
      } else if (res.status === 502 && data.reason === 'busy') {
        setError({ text: 'The AI Twin is busy for a moment. Please retry in a few seconds.', retryable: true });
      } else if (res.status === 502 && data.reason === 'auth') {
        setError({ text: 'The AI Twin could not sign in to its AI provider. The site owner needs to check the API key.', retryable: false });
      } else if (!res.ok || typeof data.reply !== 'string') {
        setError({ text: 'The AI Twin is unavailable right now. Please try again in a moment.', retryable: true });
      } else {
        const reply = orientText(data.reply, siteHost(), SITE_NAMES);
        if (isLong(reply)) grow();
        simulateTyping(reply);
      }
    } catch {
      setError({ text: 'Network problem. Check your connection and retry.', retryable: true });
    } finally {
      setLoading(false);
    }
  };

  const ask = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading || isTyping) return;
    setInput('');
    if (text.length > 160 || text.includes('\n')) grow();
    setLastUserMsg(text);
    const history = messages;
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    await send(text, history);
  };

  const handleChat = (e: React.FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  const retry = () => {
    if (!lastUserMsg || loading || isTyping) return;
    // The user bubble is already shown; resend with the history that precedes it.
    send(lastUserMsg, messages.slice(0, -1));
  };

  const toggleSize = () => { manualSize.current = true; setWide((w) => !w); };

  // Enter sends, Shift+Enter adds a line; the box grows with the text up to five lines.
  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void ask(input); }
  };
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
    el.style.overflowY = el.scrollHeight > 120 ? 'auto' : 'hidden';
  }, [input, isOpen]);

  return (
    <div className="chat">
      {isOpen && (
        <div className={`chat-win${wide ? ' is-wide' : ''}`} role="dialog" aria-label="Chat with Pavan's AI Twin">
          <div className="chat-head">
            <div className="chat-id">
              <span className="monogram" aria-hidden="true">GP</span>
              <div>
              <p className="chat-name">Pavan's AI Twin</p>
              <p className="chat-sub">{isTyping ? 'Writing…' : 'Answers from this site\'s projects, posts and logs'}</p>
              </div>
            </div>
            <span className="chat-actions">
              <button type="button" className="icon-btn chat-size" aria-label={wide ? 'Make the chat smaller' : 'Make the chat larger'} aria-pressed={wide} onClick={toggleSize}>{wide ? <Minimize2 size={16} aria-hidden /> : <Maximize2 size={16} aria-hidden />}</button>
              <button type="button" className="icon-btn" aria-label="Close chat" onClick={close}><X size={18} aria-hidden /></button>
            </span>
          </div>

          <div className="chat-msgs" ref={scrollRef} role="log" aria-live="polite" aria-label="Conversation">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg is-${m.role}`}>{m.role === 'user' ? <p className="chat-plain">{m.content}</p> : <Body text={m.content} cursor={isTyping && i === messages.length - 1} />}</div>
            ))}
            {messages.length === 1 && (
              <div className="chat-starters">
                {STARTERS.map((q) => <button key={q} type="button" className="chat-starter" onClick={() => void ask(q)}>{q}</button>)}
              </div>
            )}
            {loading && <div className="chat-msg is-assistant chat-wait" role="status" aria-label="Thinking"><span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" /></div>}
            {error && (
              <div role="alert" className="chat-error">
                <span>{error.text}</span>
                {error.retryable && <button type="button" className="chat-retry" onClick={retry}><RotateCcw size={12} aria-hidden /> Retry</button>}
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={handleChat}>
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_INPUT))}
              onKeyDown={onKey}
              placeholder="Ask about projects, skills or writing"
              aria-label="Your question"
              disabled={loading || isTyping}
              maxLength={MAX_INPUT}
            />
            {input.length >= 400 && <span className="chat-count" aria-hidden="true">{input.length}/{MAX_INPUT}</span>}
            <button type="submit" className="chat-send" aria-label="Send" disabled={!input.trim() || loading || isTyping}><Send size={16} aria-hidden /></button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button ref={launcherRef} type="button" className="chat-launch" onClick={() => setIsOpen(true)} aria-label="Ask the AI Twin" aria-haspopup="dialog">
          <Sparkles size={16} aria-hidden /><span>Ask the AI Twin</span>
        </button>
      )}
    </div>
  );
};

export default ChatBot;
