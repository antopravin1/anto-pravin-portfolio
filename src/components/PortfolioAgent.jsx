import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  Check,
  Copy,
  Bot,
  Download,
} from 'lucide-react';
import resumePdf from '../assets/ANTONY PRAVIN KUMAR RESUME.pdf';

const QUICK_PROMPTS = [
  { label: 'Skills & Stack', query: 'Tech Stack & Skills' },
  { label: 'Projects', query: 'Top Projects' },
  { label: 'Experience', query: 'Work Experience' },
  { label: 'Contact', query: 'Hire / Contact Info' },
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm Antony's AI Portfolio Assistant. Ask me anything about his full-stack experience, projects (CYMS, WarehouseHub, Fleet UI), tech stack, or availability.",
  actions: [
    { label: 'View Projects', target: 'projects' },
    { label: 'Download Resume', download: resumePdf, filename: 'ANTONY_PRAVIN_KUMAR_RESUME.pdf' },
    { label: 'Contact Antony', target: 'contact' },
  ],
};

function generatePortfolioReply(rawQuery) {
  const q = rawQuery.toLowerCase().trim();

  if (/(hi|hello|hey|vanakkam|greetings|who are you)/.test(q)) {
    return {
      text: "Hello! I'm the AI assistant for Antony Pravin Kumar A, a Full Stack Developer from Tuticorin, Tamil Nadu with 1.6+ years of production experience across Vue.js, Ionic, Node.js, MongoDB, Python, Django, and FastAPI.",
      actions: [
        { label: 'About Antony', target: 'about' },
        { label: 'Explore Skills', target: 'skills' },
      ],
    };
  }

  if (/(skill|stack|tech|vue|ionic|node|mongo|python|django|fastapi|react|frontend|backend|database)/.test(q)) {
    return {
      text: "Antony's core stack spans:\n• Frontend & Mobile: Vue.js, Ionic Framework, JavaScript (ES6+), HTML5, CSS3, Bootstrap, 2D/3D Visualizations\n• Backend & APIs: Node.js, Express.js, Python, Django, FastAPI, REST APIs, RBAC\n• Databases & Tools: MongoDB (Aggregation Pipelines), MySQL, Google Sheets API, Git, Figma",
      actions: [{ label: 'Jump to Skills', target: 'skills' }],
    };
  }

  if (/(project|cyms|container|warehouse|transport|fleet|inventory|ice cream|portfolio|work built)/.test(q)) {
    return {
      text: "Key production projects by Antony:\n1. Container Yard Management System (CYMS) — Solely built Ionic mobile app, 2D/3D yard visualization & Google Sheets Excel reporting.\n2. WarehouseHub — Solo end-to-end e-commerce warehouse booking platform (Vue.js, Node.js, MongoDB).\n3. Transport Fleet UI — Interactive 2D Vehicle Tyre & Battery Allocation module.\n4. Inventory, CFS, SMTR & Payroll enterprise modules.",
      actions: [{ label: 'View All Projects', target: 'projects' }],
    };
  }

  if (/(experience|job|company|logic|intern|app innovation|education|mca|college|degree|years)/.test(q)) {
    return {
      text: "Experience & Education:\n• Full Stack Developer at Logic Technologies, Tuticorin (Oct 2025 – Present) — Enterprise logistics, CYMS, WarehouseHub, Transport & Inventory.\n• Full Stack Developer Intern at App Innovation Technologies (Apr – Jul 2025) — Python/Django web apps.\n• MCA from Kamaraj College (2023–2025) & B.Sc. Computer Science (2020–2023).",
      actions: [{ label: 'View Timeline', target: 'experience' }],
    };
  }

  if (/(contact|hire|email|phone|call|whatsapp|linkedin|github|location|availab|freelance|resume|cv)/.test(q)) {
    return {
      text: "Antony is available for Freelance & Full-Time roles!\n• Email: antopravin1@gmail.com\n• Phone / WhatsApp: +91-867-500-9009\n• Location: Tuticorin, Tamil Nadu, India\n• Replies within 24 business hours.",
      actions: [
        { label: 'Download Resume', download: resumePdf, filename: 'ANTONY_PRAVIN_KUMAR_RESUME.pdf' },
        { label: 'Copy Email', copy: 'antopravin1@gmail.com' },
        { label: 'Open Contact Form', target: 'contact' },
        { label: 'WhatsApp', href: 'https://wa.me/918675009009' },
      ],
    };
  }

  return {
    text: "I can help you explore Antony's skills (Vue.js, Ionic, Node.js, Python/Django), enterprise projects (CYMS, WarehouseHub, Transport Fleet UI), work timeline, or contact details. Pick a topic below or jump straight to a section!",
    actions: [
      { label: 'Projects', target: 'projects' },
      { label: 'Experience', target: 'experience' },
      { label: 'Contact', target: 'contact' },
    ],
  };
}

export default function PortfolioAgent({ isRevealed = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedText, setCopiedText] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [isOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      setTimeout(() => setCopiedText(''), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      const reply = generatePortfolioReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          actions: reply.actions,
        },
      ]);
      setIsTyping(false);
    }, 380);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setIsTyping(false);
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <>
      {/* Luxury Floating AI Agent Launcher */}
      <AnimatePresence>
        {isRevealed && (
          <motion.button
            type="button"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setIsOpen((prev) => !prev)}
            className="fixed bottom-6 right-6 z-50 h-12 px-4 rounded-full bg-gradient-accent text-white shadow-xl shadow-accent/30 hover:shadow-accent/45 hover:brightness-110 active:scale-95 transition-all duration-300 flex items-center gap-2.5 cursor-pointer group border border-white/15"
            aria-label={isOpen ? 'Close AI portfolio assistant' : 'Open AI portfolio assistant'}
            aria-expanded={isOpen}
          >
            <span className="relative flex items-center justify-center">
              {isOpen ? (
                <X className="w-5 h-5 stroke-[2.25]" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-12" />
                  {/* <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-white/80 animate-pulse" /> */}
                </>
              )}
            </span>
            <span className="text-xs font-bold tracking-wide uppercase">
              {isOpen ? 'Close' : 'Ask AI'}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Luxury Glassmorphic AI Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-22 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[75vh] flex flex-col rounded-3xl bg-bg-secondary/95 backdrop-blur-2xl border border-border-custom/85 ring-1 ring-white/20 dark:ring-white/10 shadow-[0_24px_60px_-12px_rgba(15,23,42,0.3)] overflow-hidden text-left"
            role="dialog"
            aria-label="Antony's AI Portfolio Assistant"
          >
            {/* Header */}
            <div className="shrink-0 px-4 py-3.5 border-b border-border-custom/60 flex items-center justify-between bg-bg-secondary/80">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-accent text-white flex items-center justify-center shrink-0 shadow-md shadow-accent/25">
                  <Bot className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm text-text-primary leading-tight truncate">
                    Antony&apos;s AI Assistant
                  </h3>
                  <p className="text-[11px] text-text-secondary flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Online &bull; Portfolio Guide</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/80 transition-colors cursor-pointer"
                  aria-label="Reset conversation"
                  title="Reset chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/80 transition-colors cursor-pointer"
                  aria-label="Close assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 min-h-0 overflow-y-auto slim-scrollbar px-4 py-3.5 space-y-3.5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${msg.role === 'user'
                      ? 'bg-gradient-accent text-white rounded-br-md shadow-sm shadow-accent/20'
                      : 'bg-bg-tertiary/85 text-text-primary border border-border-custom/60 rounded-bl-md'
                      }`}
                  >
                    {msg.text}
                  </div>

                  {/* Interactive Quick Action Chips inside assistant reply */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                      {msg.actions.map((act) => {
                        if (act.copy) {
                          const isCopied = copiedText === act.copy;
                          return (
                            <button
                              key={act.label}
                              type="button"
                              onClick={() => handleCopy(act.copy)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-accent-muted text-accent-start border border-accent-start/20 hover:bg-accent-start hover:text-white transition-all duration-200 cursor-pointer"
                            >
                              {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              <span>{isCopied ? 'Copied!' : act.label}</span>
                            </button>
                          );
                        }

                        if (act.download) {
                          return (
                            <a
                              key={act.label}
                              href={act.download}
                              download={act.filename}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-accent-muted text-accent-start border border-accent-start/20 hover:bg-accent-start hover:text-white transition-all duration-200"
                            >
                              <Download className="w-3 h-3" />
                              <span>{act.label}</span>
                            </a>
                          );
                        }

                        if (act.href) {
                          return (
                            <a
                              key={act.label}
                              href={act.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-accent-muted text-accent-start border border-accent-start/20 hover:bg-accent-start hover:text-white transition-all duration-200"
                            >
                              <span>{act.label}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          );
                        }

                        return (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => scrollToSection(act.target)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-accent-muted text-accent-start border border-accent-start/20 hover:bg-accent-start hover:text-white transition-all duration-200 cursor-pointer"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-bg-tertiary/85 border border-border-custom/60 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-start animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-start animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-start animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="shrink-0 px-4 py-2.5 border-t border-border-custom/40 flex flex-wrap items-center gap-1.5 bg-bg-secondary/50">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  onClick={() => sendMessage(prompt.query)}
                  disabled={isTyping}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-bg-tertiary/85 hover:bg-accent-muted text-text-secondary hover:text-accent-start border border-border-custom/60 hover:border-accent-start/25 transition-all duration-200 cursor-pointer"
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 px-4 py-3 border-t border-border-custom/60 bg-bg-secondary/90 flex items-center gap-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, contact..."
                className="flex-1 bg-bg-tertiary/80 border border-border-custom/60 focus:border-accent-start/60 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder-text-secondary/60 focus:outline-none transition-colors"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-xl bg-gradient-accent text-white flex items-center justify-center shrink-0 shadow-md shadow-accent/20 hover:brightness-110 disabled:opacity-45 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer active:scale-95"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
