import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Gauge,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const SCENARIOS = {
  logistics: {
    id: 'logistics',
    label: 'TRAXX & DHL Logistics Spike',
    badge: 'ENTERPRISE OPS',
    faultNote: 'Injected 14% malformed tracking IDs — AI triage repaired & isolated',
    steps: [
      {
        code: '01',
        title: 'Event Ingestion',
        icon: Activity,
        detail: 'Concurrent asset scan payloads buffered',
        log: '[INGEST] DHL/TRAXX asset events queued cleanly',
      },
      {
        code: '02',
        title: 'AI Anomaly Triage',
        icon: Bot,
        detail: 'Duplicate tags & route mismatches flagged automatically',
        log: '[AI_TRIAGE] Payload schemas normalized prior to API commit',
      },
      {
        code: '03',
        title: 'Secure API Gateway',
        icon: ShieldCheck,
        detail: 'Role-gated Express validation & token check',
        log: '[AUTH_API] Token verified · schema guardrails passed',
      },
      {
        code: '04',
        title: 'Atomic DB Sync',
        icon: Database,
        detail: 'Consistent ledger commit with rollback protection',
        log: '[DB_COMMIT] Asset telemetry persisted · zero lock contention',
      },
      {
        code: '05',
        title: 'Live Ops Surface',
        icon: Cpu,
        detail: 'Global operations dashboard updated in real time',
        log: '[COMPLETE] Dispatch board synced across active ops terminals',
      },
    ],
  },
  hotel: {
    id: 'hotel',
    label: 'Hotel Peak Check-In Wave',
    badge: 'FULL-STACK PRODUCT',
    faultNote: 'Injected concurrent room lock race — optimistic lock prevented double booking',
    steps: [
      {
        code: '01',
        title: 'Front-Desk Trigger',
        icon: Activity,
        detail: 'Simultaneous walk-in & online room reservations',
        log: '[CHECKIN] Concurrent room lock requests initiated',
      },
      {
        code: '02',
        title: 'AI Allocation Hint',
        icon: Bot,
        detail: 'Optimal floor & housekeeping readiness matched',
        log: '[AI_ALLOC] Matched verified clean rooms with zero conflicts',
      },
      {
        code: '03',
        title: 'REST Orchestrator',
        icon: ShieldCheck,
        detail: 'Express endpoint validates rates & stay dates',
        log: '[API_OK] Availability matrix & invoice totals verified',
      },
      {
        code: '04',
        title: 'MongoDB Transaction',
        icon: Database,
        detail: 'Room state, guest profile & billing updated',
        log: '[MONGO] Reservation #HM-310 committed atomically',
      },
      {
        code: '05',
        title: 'Unified Workspace',
        icon: Cpu,
        detail: 'Front desk, staff & revenue report refreshed',
        log: '[COMPLETE] Dashboard & daily ledger synchronized',
      },
    ],
  },
  compliance: {
    id: 'compliance',
    label: 'RBL Bank Ops Compliance',
    badge: 'MISSION CRITICAL',
    faultNote: 'Injected gateway timeout — circuit breaker retried in 18ms with 0 dropped records',
    steps: [
      {
        code: '01',
        title: 'Ops Signal Capture',
        icon: Activity,
        detail: 'Production health & client workflow check initiated',
        log: '[OPS_WATCH] Scanning client pipeline checkpoints...',
      },
      {
        code: '02',
        title: 'AI Drift Detector',
        icon: Bot,
        detail: 'Cross-checks payload integrity against SLA rules',
        log: '[AI_AUDIT] Zero PII exposure · all compliance rules green',
      },
      {
        code: '03',
        title: 'Protected Route',
        icon: ShieldCheck,
        detail: 'Encrypted payload dispatched through audit layer',
        log: '[SECURE] Checksum verified · signature validated',
      },
      {
        code: '04',
        title: 'Audit Trail Write',
        icon: Database,
        detail: 'Immutable timestamped operational record stored',
        log: '[LEDGER] Audit entry #RBL-904 archived cleanly',
      },
      {
        code: '05',
        title: 'Client Readiness',
        icon: Cpu,
        detail: 'Stakeholder ops status cleared for production',
        log: '[COMPLETE] All RBL Bank operational checks verified',
      },
    ],
  },
};

export default function Background() {
  const shouldReduceMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState('logistics');
  const [activeStep, setActiveStep] = useState(4);
  const [isRunning, setIsRunning] = useState(true);
  const [loadRps, setLoadRps] = useState(1200);
  const [chaosInjected, setChaosInjected] = useState(false);

  const scenario = SCENARIOS[scenarioId];

  // Derived observability metrics reacting live to Load slider & Chaos toggle
  const p50Latency = Math.round(11 + (loadRps / 5000) * 16 + (chaosInjected ? 7 : 0));
  const p95Latency = Math.round(p50Latency * 1.65 + (chaosInjected ? 12 : 0));
  const stepIntervalMs = Math.max(650, Math.round(1550 - (loadRps / 5000) * 750));

  useEffect(() => {
    if (shouldReduceMotion || !isRunning) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= scenario.steps.length - 1 ? 0 : prev + 1));
    }, stepIntervalMs);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isRunning, scenario.steps.length, stepIntervalMs]);

  const selectScenario = (id) => {
    setScenarioId(id);
    setActiveStep(0);
    setIsRunning(true);
  };

  const replayScenario = () => {
    setActiveStep(0);
    setIsRunning(true);
  };

  return (
    <section className="section-frame sandbox-section" id="background" aria-labelledby="background-title">
      <div className="section-heading-row sandbox-top-row">
        <div>
          <div className="section-kicker">
            <span>06</span> // Live AI Operations &amp; Chaos Sandbox
          </div>
          <h2 id="background-title">
            Stress-test how AI &amp; code<br />
            survive real <em>ops pressure.</em>
          </h2>
        </div>

        <div className="sandbox-scenario-bar" role="tablist" aria-label="Choose simulation scenario">
          {Object.values(SCENARIOS).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={scenarioId === item.id}
              className={scenarioId === item.id ? 'sandbox-pill is-active' : 'sandbox-pill'}
              onClick={() => selectScenario(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        className="bento-card sandbox-console"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45 }}
      >
        <div className="sandbox-console-header">
          <div className="sandbox-console-meta">
            <span className="sandbox-badge">{scenario.badge}</span>
            <span className="sandbox-title">{scenario.label}</span>
          </div>

          <div className="sandbox-controls">
            <label className="sandbox-slider-wrap">
              <Gauge size={13} aria-hidden="true" />
              <span>Load: {loadRps} req/s</span>
              <input
                type="range"
                min="200"
                max="5000"
                step="200"
                value={loadRps}
                onChange={(event) => setLoadRps(Number(event.target.value))}
                aria-label="Simulate traffic load in requests per second"
              />
            </label>

            <button
              type="button"
              className={chaosInjected ? 'sandbox-ctrl-btn is-chaos' : 'sandbox-ctrl-btn'}
              onClick={() => {
                setChaosInjected((prev) => !prev);
                setActiveStep(1);
              }}
              aria-pressed={chaosInjected}
            >
              <AlertTriangle size={13} aria-hidden="true" />
              <span>{chaosInjected ? 'Fault Active' : 'Inject Fault'}</span>
            </button>

            <button
              type="button"
              className="sandbox-ctrl-btn"
              onClick={() => setIsRunning((prev) => !prev)}
            >
              <Play size={13} aria-hidden="true" />
              <span>{isRunning ? 'Auto' : 'Paused'}</span>
            </button>

            <button type="button" className="sandbox-ctrl-btn" onClick={replayScenario} aria-label="Replay simulation">
              <RotateCcw size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="sandbox-pipeline">
          {scenario.steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isChaosGuard = chaosInjected && idx === 1;
            const stateClass = isChaosGuard
              ? 'is-fault'
              : idx === activeStep
                ? 'is-current'
                : idx < activeStep
                  ? 'is-done'
                  : 'is-queued';

            return (
              <button
                key={step.code}
                type="button"
                className={`sandbox-node ${stateClass}`}
                onClick={() => {
                  setIsRunning(false);
                  setActiveStep(idx);
                }}
              >
                <div className="sandbox-node-top">
                  <span className="sandbox-node-code">{step.code}</span>
                  <StepIcon size={16} aria-hidden="true" />
                </div>
                <strong>{step.title}</strong>
                <p>{isChaosGuard ? 'Intercepting fault burst & auto-recovering' : step.detail}</p>
              </button>
            );
          })}
        </div>

        <div className="sandbox-bottom-grid">
          <div className="sandbox-log-stream" aria-live="polite">
            <div className="sandbox-log-header">
              <Terminal size={14} aria-hidden="true" />
              <span>LIVE OBSERVABILITY &amp; AI EXECUTION TRACE</span>
            </div>
            <div className="sandbox-log-lines">
              {chaosInjected && (
                <div className="sandbox-log-line is-fault-log">
                  <AlertTriangle size={13} aria-hidden="true" />
                  <span>[FAULT_GUARDRAIL] {scenario.faultNote}</span>
                </div>
              )}
              {scenario.steps.slice(0, activeStep + 1).map((step, idx) => (
                <div
                  key={step.code}
                  className={idx === activeStep ? 'sandbox-log-line is-latest' : 'sandbox-log-line'}
                >
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{step.log}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sandbox-metrics-col">
            <div className="sandbox-metric-card">
              <span>p50 / p95 Latency</span>
              <strong>
                {p50Latency}ms / {p95Latency}ms
              </strong>
            </div>
            <div className="sandbox-metric-card">
              <span>Throughput</span>
              <strong>{loadRps.toLocaleString()} req/s</strong>
            </div>
            <div className="sandbox-metric-card">
              <span>Dropped Ops</span>
              <strong>0.00%</strong>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
