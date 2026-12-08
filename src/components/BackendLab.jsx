import { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowLeft, Server } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import BackendLabShowcase from './showcase/BackendLabShowcase';

export default function BackendLab({ onBackToProjects }) {
  const shouldReduceMotion = useReducedMotion();
  const [serverStatus, setServerStatus] = useState({ state: 'checking', detail: 'Probing API...' });
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const probeServer = useCallback(async () => {
    setServerStatus({ state: 'checking', detail: 'Probing /api/health...' });
    const started = performance.now();
    try {
      const res = await fetch(`${apiBase}/api/health`, { signal: AbortSignal.timeout(2200) });
      if (!res.ok) throw new Error('Non-200');
      const data = await res.json();
      const ms = Math.round(performance.now() - started);
      setServerStatus({
        state: 'online',
        detail: `Express API Online · ${ms}ms · uptime ${data.uptimeSec}s`,
      });
    } catch {
      setServerStatus({
        state: 'sim',
        detail: 'Interactive Browser Mode (Start /server for live Node Express sync)',
      });
    }
  }, [apiBase]);

  useEffect(() => {
    probeServer();
  }, [probeServer]);

  return (
    <div className="designs-workspace" aria-label="Backend Engineering Lab">
      <div className="designs-toolbar">
        <div className="designs-toolbar-left">
          {onBackToProjects && (
            <button type="button" className="designs-back-btn" onClick={onBackToProjects}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Projects</span>
            </button>
          )}
          <p className="designs-subtitle">
            Interactive Node.js, Express, MongoDB &amp; Redis architecture labs—test middleware live and copy production snippets.
          </p>
        </div>

        <button
          type="button"
          className={
            serverStatus.state === 'online'
              ? 'backend-health-pill is-online'
              : 'backend-health-pill'
          }
          onClick={probeServer}
          title="Click to re-check Express /api/health"
        >
          <Server size={13} aria-hidden="true" />
          <Activity size={12} aria-hidden="true" />
          <span>{serverStatus.detail}</span>
        </button>
      </div>

      <motion.div
        className="designs-group-block"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3 }}
      >
        <div className="designs-group-header">
          <span className="arch-badge">01 // BACKEND ARCHITECTURE &amp; SECURITY LAB</span>
          <span className="designs-group-note">
            Rate limiting, JWT RBAC, Web Crypto HMAC verification, Redis cache-aside, idempotency &amp; DB indexing
          </span>
        </div>
        <BackendLabShowcase />
      </motion.div>
    </div>
  );
}
