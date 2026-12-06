import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Radar,
  Send,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { executePortfolioTool } from '../utils/webmcp';

const QUICK_PROMPTS = [
  { id: 'recruiter', label: '10s Recruiter Highlight' },
  { id: 'enterprise', label: 'Enterprise Work (DHL / RBL)' },
  { id: 'stack', label: 'Tech Stack & Architecture' },
  { id: 'hire', label: 'Draft an Inquiry for Saif' },
];

const ROLE_PRESETS = [
  {
    label: 'Full-Stack React + Node',
    jd: 'Looking for a Full-Stack Developer skilled in React, Next.js, Node.js, Express, MongoDB, SQL, REST APIs, and responsive production dashboards.',
  },
  {
    label: 'Enterprise Ops & Logistics',
    jd: 'Seeking an engineer experienced in enterprise workflows, asset tracking, client operations, API security, and cross-functional QA delivery.',
  },
];

const FIT_DIMENSIONS = [
  {
    label: 'Frontend & Interactive UI',
    keywords: ['react', 'next', 'javascript', 'tailwind', 'three', 'framer', 'ui', 'frontend', 'dashboard', 'html', 'css'],
    baseScore: 88,
  },
  {
    label: 'Backend, APIs & Data',
    keywords: ['node', 'express', 'api', 'rest', 'mongodb', 'sql', 'postgres', 'mysql', 'database', 'backend'],
    baseScore: 86,
  },
  {
    label: 'Enterprise & Ops Delivery',
    keywords: ['enterprise', 'workflow', 'ops', 'logistics', 'asset', 'tracking', 'security', 'compliance', 'qa', 'client'],
    baseScore: 90,
  },
  {
    label: 'Leadership & Mentoring',
    keywords: ['mentor', 'teach', 'lead', 'architecture', 'design', 'git', 'team', 'testing'],
    baseScore: 84,
  },
];

function analyzeJobFit(jdText) {
  const lower = jdText.toLowerCase();
  const matchedKeywords = new Set();

  const bars = FIT_DIMENSIONS.map((dim) => {
    const hits = dim.keywords.filter((kw) => {
      if (lower.includes(kw)) {
        matchedKeywords.add(kw);
        return true;
      }
      return false;
    });
    const score = Math.min(99, dim.baseScore + hits.length * 3);
    return { label: dim.label, score, hits };
  });

  const overall = Math.round(bars.reduce((acc, item) => acc + item.score, 0) / bars.length);
  return { overall, bars, matched: Array.from(matchedKeywords).slice(0, 8) };
}

function resolveAiResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('enterprise') || q.includes('dhl') || q.includes('traxx') || q.includes('rbl') || q.includes('rcs')) {
    const trace = executePortfolioTool('get_experience', { focus: 'RCS Tech LLP' });
    return {
      trace,
      title: 'Enterprise Systems & Mission Ops',
      lines: [
        '• Role: Full-stack Developer at RCS Tech LLP (Delhi, Jan 2026 – Present).',
        '• TRAXX & DHL: Architected real-time global asset tracking UI and secure backend API pipelines.',
        '• RBL Bank Ops: Led end-to-end client delivery, stability monitoring, compliance workflows, and rapid incident resolution.',
      ],
      metrics: [
        { label: 'Focus', value: 'Enterprise Ops' },
        { label: 'Clients', value: 'DHL · TRAXX · RBL' },
        { label: 'Core', value: 'React + Node + APIs' },
      ],
      action: { label: 'Jump to Enterprise Reel', section: 'work' },
    };
  }

  if (q.includes('stack') || q.includes('tech') || q.includes('react') || q.includes('node') || q.includes('skill') || q.includes('arch')) {
    const trace = executePortfolioTool('get_projects', { view: 'architecture' });
    return {
      trace,
      title: 'Full-Stack & Spatial Architecture',
      lines: [
        '• Frontend: React, Next.js, JavaScript (ES6+), Tailwind CSS, Framer Motion, Three.js.',
        '• Backend & Data: Node.js, Express, REST APIs, MongoDB, SQL / PostgreSQL.',
        '• Delivery: Requirements discovery, workflow mapping, Postman API testing, Git & GitHub CI/CD.',
      ],
      metrics: [
        { label: 'UI Layer', value: 'React / Three.js' },
        { label: 'API Layer', value: 'Node / Express' },
        { label: 'Data', value: 'MongoDB / SQL' },
      ],
      action: { label: 'Switch to Tech Lead View', persona: 'architect', section: 'work' },
    };
  }

  if (q.includes('hire') || q.includes('contact') || q.includes('draft') || q.includes('inquiry') || q.includes('interview') || q.includes('email')) {
    const trace = executePortfolioTool('get_portfolio_summary', { intent: 'dispatch_brief' });
    return {
      trace,
      title: 'AI Brief Prepared for Dispatch',
      lines: [
        '• Availability: Open to Full-stack engineering roles, enterprise product builds, and technical consulting.',
        '• Location: Delhi, India (Remote & Hybrid friendly).',
        '• Click below to pre-fill a tailored message in the Contact Dispatch section.',
      ],
      metrics: [
        { label: 'Email', value: 'saif112340@gmail.com' },
        { label: 'Response', value: '< 24h' },
        { label: 'Status', value: 'Available' },
      ],
      action: {
        label: 'Open Pre-filled Contact Brief',
        section: 'contact',
        preset: {
          name: '',
          email: '',
          body: 'Hi Saif,\n\nI explored your interactive portfolio and would love to connect regarding a full-stack engineering opportunity / project collaboration.\n\nBest regards,',
        },
      },
    };
  }

  if (q.includes('hotel') || q.includes('project') || q.includes('work') || q.includes('demo')) {
    const trace = executePortfolioTool('get_projects', { filter: 'all' });
    return {
      trace,
      title: 'Featured Product Walkthroughs',
      lines: [
        '• Hotel Management Dashboard: Full-stack React + Node/Express + MongoDB workspace for bookings, room matrix, staff coordination, and reporting.',
        '• TRAXX & DHL Asset Management: Enterprise logistics & asset telemetry system built at RCS Tech LLP.',
        '• Switch any project card to "Live Architecture" to watch simulated API and database packet flow.',
      ],
      metrics: [
        { label: 'Public Repo', value: 'GitHub Live' },
        { label: 'Hosted Demo', value: 'Render Cloud' },
        { label: 'Enterprise', value: 'TRAXX / DHL' },
      ],
      action: { label: 'Watch Project Reels', section: 'work' },
    };
  }

  const trace = executePortfolioTool('get_portfolio_summary', { mode: 'executive' });
  return {
    trace,
    title: '10-Second Executive Snapshot — Saif Khan',
    lines: [
      '• Full-stack Developer at RCS Tech LLP building production systems for TRAXX, DHL, and RBL Bank.',
      '• Former Full-stack Instructor at Aptech Learning (2024–2026) and IT Expert at Dashamlav (2022–2024).',
      '• Strength: Turning fragmented business workflows into clear React + Node.js/MongoDB/SQL products.',
    ],
    metrics: [
      { label: 'Track Record', value: '2022 – Present' },
      { label: 'Specialty', value: 'Ops & Dashboards' },
      { label: 'Watch Mode', value: 'Guided Tour Ready' },
    ],
    action: { label: 'Start Guided Watch Tour', startTour: true },
  };
}

export default function AIConcierge({
  isOpen,
  onClose,
  onNavigate,
  onStartTour,
  onPrefillContact,
  onSetPersona,
  onOpenResume,
}) {
  const [mode, setMode] = useState('briefing');
  const [input, setInput] = useState('');
  const [jdInput, setJdInput] = useState(ROLE_PRESETS[0].jd);
  const [activePrompt, setActivePrompt] = useState('recruiter');
  const [response, setResponse] = useState(() => resolveAiResponse('recruiter'));
  const [streamCount, setStreamCount] = useState(0);
  const [isPlayingBrief, setIsPlayingBrief] = useState(false);
  const inputRef = useRef(null);
  const briefAudioRef = useRef(null);

  const fitAnalysis = useMemo(() => analyzeJobFit(jdInput), [jdInput]);
  const hasWebMcp =
    typeof navigator !== 'undefined' && typeof navigator.modelContext?.registerTool === 'function';

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || mode !== 'briefing') return undefined;
    setStreamCount(0);
    const fullTextLen = response.lines.join('\n').length;
    const interval = window.setInterval(() => {
      setStreamCount((prev) => {
        if (prev >= fullTextLen) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 4;
      });
    }, 14);
    return () => window.clearInterval(interval);
  }, [isOpen, mode, response]);

  const runQuery = (text, id = 'custom') => {
    if (briefAudioRef.current) {
      briefAudioRef.current.pause();
      briefAudioRef.current = null;
      setIsPlayingBrief(false);
    }
    setActivePrompt(id);
    setResponse(resolveAiResponse(text));
  };

  const togglePlayBrief = () => {
    if (isPlayingBrief && briefAudioRef.current) {
      briefAudioRef.current.pause();
      briefAudioRef.current = null;
      setIsPlayingBrief(false);
      return;
    }
    const audioKey = ['recruiter', 'enterprise', 'stack', 'hire'].includes(activePrompt)
      ? activePrompt
      : 'recruiter';
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/brief-${audioKey}.mp3`);
    briefAudioRef.current = audio;
    audio.onplaying = () => setIsPlayingBrief(true);
    audio.onended = () => setIsPlayingBrief(false);
    audio.onerror = () => setIsPlayingBrief(false);
    audio.play().catch(() => setIsPlayingBrief(false));
  };

  useEffect(() => () => {
    if (briefAudioRef.current) {
      briefAudioRef.current.pause();
      briefAudioRef.current = null;
    }
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!input.trim()) return;
    runQuery(input.trim(), 'custom');
  };

  const handleAction = () => {
    if (response.action?.persona && onSetPersona) {
      onSetPersona(response.action.persona);
    }
    if (response.action?.startTour) {
      onClose();
      onStartTour();
      return;
    }
    if (response.action?.preset && onPrefillContact) {
      onPrefillContact(response.action.preset);
    }
    if (response.action?.section) {
      onClose();
      onNavigate(response.action.section);
    }
  };

  const joinedLines = response.lines.join('\n');
  const visibleLines = joinedLines.slice(0, streamCount).split('\n');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="ai-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-concierge-title"
        >
          <motion.div
            className="ai-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="ai-modal-header">
              <div className="ai-modal-brand">
                <span className="ai-pulse-dot" aria-hidden="true" />
                <Bot size={18} aria-hidden="true" />
                <div>
                  <h2 id="ai-concierge-title">Saif-AI Neural Briefing</h2>
                  <span>
                    {hasWebMcp ? 'WebMCP Registered · Live Agent Tools' : 'Structured MCP Tool Engine · Role-Fit Scanner'}
                  </span>
                </div>
              </div>
              <button type="button" className="ai-close-btn" onClick={onClose} aria-label="Close AI assistant">
                <X size={18} />
              </button>
            </div>

            <div className="ai-mode-switch" role="tablist" aria-label="Assistant mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'briefing'}
                className={mode === 'briefing' ? 'ai-mode-tab is-active' : 'ai-mode-tab'}
                onClick={() => setMode('briefing')}
              >
                <Sparkles size={14} aria-hidden="true" /> Neural Briefing
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'fit'}
                className={mode === 'fit' ? 'ai-mode-tab is-active' : 'ai-mode-tab'}
                onClick={() => setMode('fit')}
              >
                <Radar size={14} aria-hidden="true" /> Role-Fit Analyzer
              </button>
            </div>

            {mode === 'briefing' ? (
              <>
                <div className="ai-quick-chips" role="group" aria-label="Suggested questions">
                  {QUICK_PROMPTS.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      className={activePrompt === chip.id ? 'ai-chip is-active' : 'ai-chip'}
                      onClick={() => {
                        setInput(chip.label);
                        runQuery(chip.label, chip.id);
                      }}
                    >
                      <Sparkles size={13} aria-hidden="true" />
                      {chip.label}
                    </button>
                  ))}
                </div>

                <div className="ai-output-card">
                  {response.trace && (
                    <div className="mcp-trace-pill">
                      <Cpu size={12} aria-hidden="true" />
                      <span>
                        MCP CALL → {response.trace.tool}({JSON.stringify(response.trace.args)}) ·{' '}
                        {response.trace.latencyMs}ms · OK
                      </span>
                    </div>
                  )}

                  <div className="ai-output-header-row">
                    <div className="ai-output-header">
                      <Terminal size={14} aria-hidden="true" />
                      <span>{response.title}</span>
                    </div>
                    <button
                      type="button"
                      className={isPlayingBrief ? 'ai-listen-btn is-active' : 'ai-listen-btn'}
                      onClick={togglePlayBrief}
                      title="Listen with Neerja Indian Neural Voice"
                    >
                      {isPlayingBrief ? <VolumeX size={13} aria-hidden="true" /> : <Volume2 size={13} aria-hidden="true" />}
                      <span>{isPlayingBrief ? 'Stop' : 'Listen (Neerja)'}</span>
                    </button>
                  </div>

                  <div className="ai-output-lines">
                    {visibleLines.map((line, index) => (
                      <p key={`${response.title}-${index}`}>{line}</p>
                    ))}
                  </div>

                  <div className="ai-metrics-row">
                    {response.metrics.map((metric) => (
                      <div className="ai-metric-pill" key={metric.label}>
                        <span className="ai-metric-label">{metric.label}</span>
                        <span className="ai-metric-val">{metric.value}</span>
                      </div>
                    ))}
                  </div>

                  {response.action && (
                    <button type="button" className="button button-primary ai-action-btn" onClick={handleAction}>
                      <span>{response.action.label}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <form className="ai-input-bar" onSubmit={handleSubmit}>
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Ask anything: e.g. 'DHL experience', 'React & Node stack', 'Hotel project'..."
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    aria-label="Ask Saif AI a question"
                  />
                  <button type="submit" className="ai-send-btn" aria-label="Submit question">
                    <Send size={16} />
                  </button>
                </form>
              </>
            ) : (
              <div className="ai-fit-panel">
                <div className="ai-fit-presets">
                  {ROLE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="ai-chip"
                      onClick={() => setJdInput(preset.jd)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <textarea
                  className="ai-fit-textarea"
                  rows={3}
                  value={jdInput}
                  onChange={(event) => setJdInput(event.target.value)}
                  placeholder="Paste any job description or role keywords to scan fit..."
                  aria-label="Paste job description for fit analysis"
                />

                <div className="ai-fit-results">
                  <div className="ai-fit-score-header">
                    <div>
                      <span className="ai-metric-label">ESTIMATED ROLE ALIGNMENT</span>
                      <strong>{fitAnalysis.overall}% Match</strong>
                    </div>
                    <div className="ai-fit-matched">
                      {fitAnalysis.matched.map((kw) => (
                        <span key={kw} className="ai-match-tag">
                          <CheckCircle2 size={11} aria-hidden="true" /> {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="ai-fit-bars">
                    {fitAnalysis.bars.map((bar) => (
                      <div className="ai-fit-bar-row" key={bar.label}>
                        <div className="ai-fit-bar-meta">
                          <span>{bar.label}</span>
                          <span>{bar.score}%</span>
                        </div>
                        <div className="ai-fit-track">
                          <div className="ai-fit-fill" style={{ width: `${bar.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="ai-fit-action-row">
                    <button
                      type="button"
                      className="button button-primary ai-action-btn"
                      onClick={() => {
                        if (onPrefillContact) {
                          onPrefillContact({
                            body: `Hi Saif,\n\nYour profile scored ${fitAnalysis.overall}% alignment against our role requirements (${fitAnalysis.matched.join(', ') || 'full-stack engineering'}). Would love to connect!\n`,
                          });
                        }
                        onClose();
                        onNavigate('contact');
                      }}
                    >
                      <span>Send Role Brief</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    {onOpenResume && (
                      <button
                        type="button"
                        className="button button-secondary ai-action-btn"
                        onClick={onOpenResume}
                      >
                        <span>Export PDF CV</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
