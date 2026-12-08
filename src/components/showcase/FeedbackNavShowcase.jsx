import { useState } from 'react';
import {
  Bell,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ComponentCardGrid from './ComponentCardGrid';

function StepperDemo() {
  const steps = ['Schema', 'Validate', 'Deploy', 'Live'];
  const [step, setStep] = useState(1);

  return (
    <div className="df-stage">
      <div className="stepper-track">
        {steps.map((label, idx) => {
          const state = idx < step ? 'is-done' : idx === step ? 'is-active' : '';
          return (
            <button
              key={label}
              type="button"
              className={`stepper-node ${state}`}
              onClick={() => setStep(idx)}
            >
              <span className="stepper-circle">
                {idx < step ? <Check size={11} /> : idx + 1}
              </span>
              <span className="stepper-label">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="stepper-footer">
        <span className="demo-badge">STEP {step + 1} OF {steps.length}</span>
        <div className="stepper-btns">
          <button
            type="button"
            className="sandbox-ctrl-btn"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Back
          </button>
          <button
            type="button"
            className="sandbox-ctrl-btn"
            onClick={() => setStep((s) => (s + 1) % steps.length)}
          >
            {step === steps.length - 1 ? 'Restart' : 'Next Step'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToastStackDemo() {
  const [toasts, setToasts] = useState([
    { id: 1, title: 'API Sync Complete', tone: 'good' },
  ]);

  const pushToast = (tone) => {
    const labels = {
      good: 'Deployment #108 verified',
      warn: 'Latency spike buffered (18ms)',
    };
    setToasts((prev) => [
      { id: Date.now(), title: labels[tone], tone },
      ...prev.slice(0, 2),
    ]);
  };

  return (
    <div className="df-stage">
      <div className="toast-controls">
        <button type="button" className="sandbox-ctrl-btn" onClick={() => pushToast('good')}>
          <Bell size={12} aria-hidden="true" /> + Success Toast
        </button>
        <button type="button" className="sandbox-ctrl-btn is-chaos" onClick={() => pushToast('warn')}>
          <Bell size={12} aria-hidden="true" /> + Alert Toast
        </button>
      </div>

      <div className="toast-queue">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className={`toast-item is-${toast.tone}`}
            >
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{toast.title}</span>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                aria-label="Dismiss toast"
              >
                <X size={12} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function MiniCommandPaletteDemo() {
  const commands = [
    { id: 'deploy', label: 'Trigger Production Build', shortcut: '⌘B' },
    { id: 'audit', label: 'Run Security & Schema Audit', shortcut: '⌘A' },
    { id: 'logs', label: 'Stream Live API Telemetry', shortcut: '⌘L' },
  ];
  const [query, setQuery] = useState('');
  const [lastRun, setLastRun] = useState('Ready — pick or search a command');

  const matches = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="df-stage">
      <div className="mini-cmd-search">
        <Search size={13} aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search commands..."
          aria-label="Search commands"
        />
      </div>

      <div className="mini-cmd-list">
        {matches.map((cmd) => (
          <button
            key={cmd.id}
            type="button"
            className="mini-cmd-row"
            onClick={() => setLastRun(`Executed: ${cmd.label}`)}
          >
            <span>
              <Terminal size={12} aria-hidden="true" /> {cmd.label}
            </span>
            <kbd>{cmd.shortcut}</kbd>
          </button>
        ))}
      </div>

      <span className="mini-cmd-status">{lastRun}</span>
    </div>
  );
}

function SecretRevealDemo() {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [secret, setSecret] = useState('sk_live_saif_9f4a88b21c7e4012');

  const rotateKey = () => {
    const suffix = Math.random().toString(16).slice(2, 10);
    setSecret(`sk_live_saif_${suffix}82c1`);
  };

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const masked = `${secret.slice(0, 12)}••••••••••••${secret.slice(-4)}`;

  return (
    <div className="df-stage">
      <div className="secret-header">
        <span className="demo-badge">
          <KeyRound size={12} aria-hidden="true" /> PRODUCTION API KEY
        </span>
        <button type="button" className="sandbox-ctrl-btn" onClick={rotateKey}>
          <RefreshCw size={11} aria-hidden="true" /> Rotate
        </button>
      </div>

      <div className="secret-row">
        <code>{visible ? secret : masked}</code>
        <div className="secret-actions">
          <button
            type="button"
            className="showcase-icon-btn"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide secret key' : 'Reveal secret key'}
          >
            {visible ? <EyeOff size={13} /> : <Eye size={13} />}
          </button>
          <button
            type="button"
            className="showcase-icon-btn"
            onClick={copyKey}
            aria-label="Copy secret key"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
      </div>
    </div>
  );
}

const FEEDBACK_NAV_VARIANTS = [
  {
    id: 'stepper',
    title: '01 · Multi-Step Workflow Stepper',
    tag: 'Onboarding / Ops',
    Component: StepperDemo,
    code: `{steps.map((label, idx) => (
  <button className={idx < step ? 'done' : idx === step ? 'active' : ''} onClick={() => setStep(idx)}>
    {idx < step ? '✓' : idx + 1} {label}
  </button>
))}`,
  },
  {
    id: 'toast-queue',
    title: '02 · Stacked Dismissible Toast Queue',
    tag: 'Framer Motion',
    Component: ToastStackDemo,
    code: `<AnimatePresence initial={false}>
  {toasts.map((t) => (
    <motion.div key={t.id} layout initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 24 }}>
      {t.title}
    </motion.div>
  ))}
</AnimatePresence>`,
  },
  {
    id: 'command-palette',
    title: '03 · Searchable Mini Command Palette',
    tag: 'Keyboard UX',
    Component: MiniCommandPaletteDemo,
    code: `const matches = commands.filter((c) =>
  c.label.toLowerCase().includes(query.toLowerCase())
);`,
  },
  {
    id: 'secret-reveal',
    title: '04 · Maskable API Key + Rotate Control',
    tag: 'Developer Dashboard',
    Component: SecretRevealDemo,
    code: `const masked = \`\${key.slice(0, 12)}••••••••\${key.slice(-4)}\`;
<code>{visible ? key : masked}</code>`,
  },
];

export default function FeedbackNavShowcase() {
  return <ComponentCardGrid items={FEEDBACK_NAV_VARIANTS} variantClass="is-menus" />;
}

