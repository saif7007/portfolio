import { useEffect, useState } from 'react';
import { Activity, ArrowDownRight, Bot, Cpu, FileText, Play, Sparkles, UserCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PERSONA_PROFILES } from '../utils/webmcp';

const FOCUS_STREAMS = [
  'ENTERPRISE OPS // TRAXX & DHL',
  'PRODUCTION INTERFACES // REACT + THREE.JS',
  'SECURE DATA PIPELINES // NODE + EXPRESS',
  'CLIENT DELIVERY // RBL BANK OPS',
];

const TELEMETRY_NODES = [
  { label: 'UI_ENGINE', status: '60 FPS READY', latency: '12ms' },
  { label: 'API_MESH', status: 'REST / AUTH OK', latency: '28ms' },
  { label: 'DATA_SYNC', status: 'MONGO / SQL', latency: '19ms' },
];

function detectClientPlatform() {
  if (typeof navigator === 'undefined') return 'Web Client';
  const ua = navigator.userAgent;
  if (ua.includes('Win')) return 'Windows';
  if (ua.includes('Mac')) return 'macOS';
  if (ua.includes('Linux')) return 'Linux';
  if (ua.includes('Android')) return 'Android';
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS';
  return 'Web Client';
}

export default function Hero({
  onExplore,
  onStartTour,
  onOpenAi,
  onOpenResume,
  persona = 'recruiter',
  onSelectPersona,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [widgetTab, setWidgetTab] = useState('signal');
  const [streamIndex, setStreamIndex] = useState(0);
  const [viewportInfo, setViewportInfo] = useState(() => ({
    os: detectClientPlatform(),
    size: typeof window !== 'undefined' ? `${window.innerWidth}×${window.innerHeight}` : '1440×900',
  }));

  const activeProfile = PERSONA_PROFILES[persona] || PERSONA_PROFILES.recruiter;

  useEffect(() => {
    setWidgetTab(activeProfile.defaultHeroTab);
  }, [activeProfile.defaultHeroTab]);

  useEffect(() => {
    const updateSize = () => {
      setViewportInfo({
        os: detectClientPlatform(),
        size: `${window.innerWidth}×${window.innerHeight}`,
      });
    };
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setStreamIndex((prev) => (prev + 1) % FOCUS_STREAMS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const enter = (y, delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: shouldReduceMotion ? { duration: 0 } : { duration: 0.55, delay },
  });

  return (
    <section className="hero-section section-frame" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.p className="eyebrow" {...enter(14)}>
          <span className="live-indicator" aria-hidden="true" />
          <Sparkles size={14} aria-hidden="true" />
          <span>Saif Khan · {activeProfile.badge}</span>
        </motion.p>

        <div className="persona-switcher" role="group" aria-label="Adapt portfolio for your role">
          <span className="persona-label">
            <UserCheck size={13} aria-hidden="true" /> Viewing as:
          </span>
          {Object.values(PERSONA_PROFILES).map((profile) => (
            <button
              key={profile.id}
              type="button"
              className={persona === profile.id ? 'persona-btn is-active' : 'persona-btn'}
              onClick={() => onSelectPersona?.(profile.id)}
            >
              {profile.label}
            </button>
          ))}
        </div>

        <div className="hero-stream-pill" aria-live="polite">
          <Cpu size={13} aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.span
              key={FOCUS_STREAMS[streamIndex]}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {FOCUS_STREAMS[streamIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.h1 id="hero-title" {...enter(22, 0.08)}>
          Watch systems<br />
          built for <span>production.</span>
        </motion.h1>

        <motion.p className="hero-summary" key={activeProfile.id} {...enter(12, 0.05)}>
          {activeProfile.summary}
        </motion.p>

        <motion.div className="hero-actions" {...enter(16, 0.2)}>
          <button className="button button-primary" type="button" onClick={onStartTour}>
            <Play size={16} aria-hidden="true" /> Watch Live Tour
          </button>
          <button className="button button-secondary" type="button" onClick={onOpenAi}>
            <Bot size={17} aria-hidden="true" /> Ask Saif AI
          </button>
          <button className="text-action" type="button" onClick={onOpenResume}>
            <FileText size={16} aria-hidden="true" /> Resume PDF
          </button>
          <button className="text-action" type="button" onClick={onExplore}>
            Explore Work <ArrowDownRight size={16} aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      <motion.aside
        className="hero-widget"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.18 }}
        aria-label="Live AI system telemetry"
      >
        <div className="widget-header">
          <div className="widget-dots" aria-hidden="true">
            <span className="widget-dot" />
            <span className="widget-dot" />
            <span className="widget-dot" />
          </div>
          <div className="widget-tabs" role="tablist" aria-label="Telemetry view">
            <button
              type="button"
              role="tab"
              aria-selected={widgetTab === 'signal'}
              className={widgetTab === 'signal' ? 'widget-tab is-active' : 'widget-tab'}
              onClick={() => setWidgetTab('signal')}
            >
              <Activity size={12} aria-hidden="true" /> Live Signal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={widgetTab === 'brief'}
              className={widgetTab === 'brief' ? 'widget-tab is-active' : 'widget-tab'}
              onClick={() => setWidgetTab('brief')}
            >
              <Sparkles size={12} aria-hidden="true" /> 10s Brief
            </button>
          </div>
        </div>

        <div className="widget-body">
          {widgetTab === 'signal' ? (
            <div className="telemetry-panel">
              <div className="neural-wave" aria-hidden="true">
                {Array.from({ length: 24 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="wave-bar"
                    style={{ animationDelay: `${idx * 0.08}s` }}
                  />
                ))}
              </div>

              <div className="telemetry-nodes">
                {TELEMETRY_NODES.map((node) => (
                  <div className="telemetry-node-row" key={node.label}>
                    <span className="node-dot" aria-hidden="true" />
                    <span className="widget-label">{node.label}</span>
                    <span className="widget-value">{node.status}</span>
                    <span className="node-latency">{node.latency}</span>
                  </div>
                ))}
              </div>

              <div className="telemetry-meta">
                <span>CLIENT: {viewportInfo.os}</span>
                <span>FOCUS: {activeProfile.highlightMetric}</span>
              </div>
            </div>
          ) : (
            <div className="brief-grid">
              <div className="brief-stat">
                <span className="brief-kicker">CURRENT ROLE</span>
                <strong>Full-stack Dev</strong>
                <span>RCS Tech LLP · Delhi</span>
              </div>
              <div className="brief-stat">
                <span className="brief-kicker">ENTERPRISE</span>
                <strong>TRAXX · DHL · RBL</strong>
                <span>Asset &amp; Ops Systems</span>
              </div>
              <div className="brief-stat">
                <span className="brief-kicker">CORE STACK</span>
                <strong>React · Node · SQL</strong>
                <span>MongoDB · Three.js</span>
              </div>
              <div className="brief-stat">
                <span className="brief-kicker">LEADERSHIP</span>
                <strong>2022 – Present</strong>
                <span>Dev · Ops · Instructor</span>
              </div>
            </div>
          )}

          <div className="terminal-rule" />
          <div className="widget-footer-links">
            <a href="https://github.com/saif7007" target="_blank" rel="noreferrer" className="widget-social-link">
              <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/saif-khan-63b0802a6/"
              target="_blank"
              rel="noreferrer"
              className="widget-social-link"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" height="15" width="15" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </motion.aside>
    </section>
  );
}
