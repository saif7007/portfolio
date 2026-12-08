import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const email = 'saif112340@gmail.com';

const AI_TEMPLATES = [
  {
    id: 'role',
    label: 'Full-Stack Role',
    body: 'Hi Saif,\n\nWe are looking for a full-stack engineer with React, Node.js, and production dashboard experience. Are you available for a quick intro call this week?',
  },
  {
    id: 'enterprise',
    label: 'Enterprise / Ops Build',
    body: 'Hi Saif,\n\nWe saw your TRAXX/DHL and operational dashboard work and would like to discuss building a workflow-driven web platform for our team.',
  },
  {
    id: 'cv',
    label: 'Request CV',
    body: 'Hi Saif,\n\nCould you please share your latest CV and availability for full-stack opportunities?',
  },
];

export default function Contact({ prefill }) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState({ name: '', email: '', body: '' });
  const [isReady, setIsReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [apiReceipt, setApiReceipt] = useState(null);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    if (!prefill) return;
    setMessage((prev) => ({
      name: prefill.name ?? prev.name,
      email: prefill.email ?? prev.email,
      body: prefill.body ?? prev.body,
    }));
    setIsReady(false);
  }, [prefill]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const applyTemplate = (template) => {
    setActiveTemplate(template.id);
    setMessage((prev) => ({ ...prev, body: template.body }));
    setIsReady(false);
    setApiReceipt(null);
  };

  const prepareMessage = async (event) => {
    event.preventDefault();
    setSending(true);
    setApiReceipt(null);

    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': `contact_${message.email}_${message.body.length}`,
        },
        body: JSON.stringify(message),
        signal: AbortSignal.timeout(2500),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setApiReceipt(data);
        setIsReady(false);
        setSending(false);
        return;
      }
    } catch {
      // No live backend server reachable; fall back to mailto dispatch
    }

    setSending(false);
    setIsReady(true);
  };

  const mailto = `mailto:${email}?subject=${encodeURIComponent(`Portfolio enquiry from ${message.name || 'a visitor'}`)}&body=${encodeURIComponent(`Name: ${message.name}\nEmail: ${message.email}\n\n${message.body}`)}`;

  return (
    <section className="section-frame contact-section" id="contact" aria-labelledby="contact-title">
      <motion.div
        className="contact-card bento-card"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
      >
        <div className="contact-info">
          <div className="section-kicker">
            <span>06</span> // AI Dispatch & Contact
          </div>
          <h2 id="contact-title">
            Let&apos;s build something<br />
            that earns its place.
          </h2>
          <p>
            Have a role, product, or operational system in mind? Pick an AI quick-draft or send a direct note.
          </p>

          <div className="contact-links-block">
            <a href={`mailto:${email}`} className="contact-email">
              <Mail size={22} aria-hidden="true" /> {email}
            </a>

            <div className="contact-socials">
              <button
                className="button button-secondary contact-action-btn"
                type="button"
                onClick={copyEmail}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy Email'}
              </button>
              <a
                href="https://github.com/saif7007"
                target="_blank"
                rel="noreferrer"
                className="contact-social-pill"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/saif-khan-63b0802a6/"
                target="_blank"
                rel="noreferrer"
                className="contact-social-pill"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" height="16" width="16" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div>
          <form className="contact-form" onSubmit={prepareMessage}>
            <div className="ai-draft-bar" role="group" aria-label="AI quick draft templates">
              <span className="ai-draft-label">
                <Sparkles size={13} aria-hidden="true" /> Quick Draft:
              </span>
              {AI_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  className={activeTemplate === tpl.id ? 'ai-draft-chip is-active' : 'ai-draft-chip'}
                  onClick={() => applyTemplate(tpl)}
                >
                  {tpl.label}
                </button>
              ))}
            </div>

            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                placeholder="Jane Doe"
                value={message.name}
                onChange={(event) => setMessage({ ...message, name: event.target.value })}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="jane@example.com"
                value={message.email}
                onChange={(event) => setMessage({ ...message, email: event.target.value })}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="4"
                placeholder="Tell me a bit about your project or role..."
                value={message.body}
                onChange={(event) => setMessage({ ...message, body: event.target.value })}
                required
              />
            </div>
            <button className="button button-primary form-submit" type="submit" disabled={sending}>
              <Send size={18} aria-hidden="true" /> {sending ? 'Sending via API...' : 'Send / Prepare Email'}
            </button>
            {apiReceipt && (
              <p className="contact-ready-status" role="status">
                <Check size={16} aria-hidden="true" /> Dispatched via Express API ({apiReceipt.id} · {apiReceipt.deliveredVia}).
              </p>
            )}
            {isReady && (
              <p className="contact-ready-status" role="status">
                <Check size={16} aria-hidden="true" /> Ready.{' '}
                <a href={mailto} className="contact-send-link">
                  Send via mail client <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </p>
            )}
          </form>
        </div>
      </motion.div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Saif Khan</span>
        <span>AI-Interactive Production Portfolio · Delhi, India</span>
      </footer>
    </section>
  );
}
