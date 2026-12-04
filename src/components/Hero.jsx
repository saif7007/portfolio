import { useState, useEffect } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero({ onExplore }) {
  const shouldReduceMotion = useReducedMotion();
  const [visitorInfo, setVisitorInfo] = useState({ loc: 'Scanning...', ip: 'Scanning...', os: 'Scanning...' });
  const [scanStep, setScanStep] = useState(0);

  useEffect(() => {
    // Basic OS detection
    const ua = navigator.userAgent;
    let os = 'Unknown System';
    if (ua.indexOf('Win') !== -1) os = 'Windows';
    if (ua.indexOf('Mac') !== -1) os = 'MacOS';
    if (ua.indexOf('Linux') !== -1) os = 'Linux';
    if (ua.indexOf('Android') !== -1) os = 'Android';
    if (ua.indexOf('like Mac') !== -1) os = 'iOS';
    
    // Fetch Location and IP
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        setVisitorInfo({
          loc: `${data.city || 'Unknown'}, ${data.country_name || 'Earth'}`,
          ip: data.ip || 'Hidden',
          os: os
        });
      })
      .catch(() => {
        setVisitorInfo({ loc: 'Encrypted', ip: 'Encrypted', os: os });
      });

    // Sequence the AI scanning animation
    const timers = [
      setTimeout(() => setScanStep(1), 1000), // Init
      setTimeout(() => setScanStep(2), 2200), // Network
      setTimeout(() => setScanStep(3), 3200), // System
      setTimeout(() => setScanStep(4), 4500)  // Complete
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const enter = (y, delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: shouldReduceMotion ? { duration: 0 } : { duration: 0.55, delay },
  });

  return (
    <section className="hero-section section-frame" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          {...enter(14)}
        >
          <Sparkles size={14} aria-hidden="true" /> Full-stack developer · Delhi, India
        </motion.p>
        <p className="hero-name">SAIF KHAN <span>— FULL-STACK DEVELOPER</span></p>
        <motion.h1
          id="hero-title"
          {...enter(24, 0.08)}
        >
          Engineering software<br />
          that holds up in <span>production.</span>
        </motion.h1>
        <motion.p
          className="hero-summary"
          {...enter(18, 0.16)}
        >
          I&apos;m Saif Khan, a full-stack developer based in Delhi who turns operational complexity into clear, dependable web products—across dashboards, APIs, and business-critical workflows.
        </motion.p>
        <motion.div
          className="hero-actions"
          {...enter(18, 0.24)}
        >
          <button className="button button-primary" type="button" onClick={onExplore}>
            Explore selected work <ArrowDownRight size={18} aria-hidden="true" />
          </button>
          <a className="button button-secondary" href="mailto:saif112340@gmail.com?subject=Let's%20work%20together">
            Let&apos;s talk <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="text-action" href="mailto:saif112340@gmail.com?subject=CV%20request">
            <FileText size={17} aria-hidden="true" /> Request CV
          </a>
        </motion.div>
      </div>

      <motion.aside
        className="hero-widget"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.65, delay: 0.2 }}
        aria-label="System status snapshot"
      >
        <div className="widget-header">
          <div className="widget-dots">
            <span className="widget-dot" />
            <span className="widget-dot" />
            <span className="widget-dot" />
          </div>
          <span className="widget-title">neural_scan.sh</span>
        </div>
        <div className="widget-body" style={{ minHeight: '170px' }}>
          
          {scanStep === 0 && <div className="widget-row" style={{ color: 'var(--accent-color)' }}>{'>'} WAKING NEURAL LINK...</div>}
          
          {scanStep >= 1 && <div className="widget-row" style={{ color: 'var(--text-secondary)' }}>{'>'} VISITOR DETECTED. ANALYZING...</div>}
          
          {scanStep >= 2 && (
            <div className="widget-row">
              <span className="widget-label">Origin:</span>
              <span className="widget-value">{visitorInfo.loc} (IP: {visitorInfo.ip})</span>
            </div>
          )}
          
          {scanStep >= 3 && (
            <div className="widget-row">
              <span className="widget-label">System:</span>
              <span className="widget-value">{visitorInfo.os} Client</span>
            </div>
          )}
          
          {scanStep >= 4 && (
            <div className="widget-row">
              <span className="widget-label">Threat:</span>
              <span className="widget-value" style={{ color: '#27C93F' }}>Zero. Human visitor authorized.</span>
            </div>
          )}

          <div className="terminal-rule" style={{ margin: '1.5rem 0', background: 'var(--card-border)', height: '1px' }} />
          <div className="social-links" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <a href="https://github.com/saif7007" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
              <img src="https://cdn.simpleicons.org/github/A1A1AA" style={{ width: 16, height: 16 }} alt="" aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/saif-khan-63b0802a6/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
              <svg viewBox="0 0 24 24" fill="currentColor" height="16" width="16" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> LinkedIn
            </a>
          </div>
        </div>
      </motion.aside>

      <div className="hero-footnote">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" aria-hidden="true" />
      </div>
    </section>
  );
}
