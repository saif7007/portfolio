import { useEffect, useRef, useState } from 'react';
import { Bot, CheckCircle2, Play, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ComponentCardGrid from './ComponentCardGrid';

function HoldConfirmDemo() {
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const timerRef = useRef(null);

  const startHold = () => {
    if (confirmed) return;
    const start = performance.now();
    const duration = 950;
    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        timerRef.current = window.requestAnimationFrame(tick);
      } else {
        setConfirmed(true);
        window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1600);
      }
    };
    timerRef.current = window.requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    if (timerRef.current) window.cancelAnimationFrame(timerRef.current);
    if (!confirmed) setProgress(0);
  };

  useEffect(() => () => {
    if (timerRef.current) window.cancelAnimationFrame(timerRef.current);
  }, []);

  return (
    <div className="hover-demo-stage-center">
      <button
        type="button"
        className={confirmed ? 'hold-btn is-confirmed' : 'hold-btn'}
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
      >
        <span className="hold-fill" style={{ width: `${progress}%` }} aria-hidden="true" />
        <span className="hold-label">
          {confirmed ? (
            <>
              <CheckCircle2 size={15} aria-hidden="true" /> Deployed!
            </>
          ) : (
            <>
              <ShieldAlert size={15} aria-hidden="true" /> Hold 1s to Deploy
            </>
          )}
        </span>
      </button>
    </div>
  );
}

function RollingCounterDemo() {
  const [count, setCount] = useState(1240);

  return (
    <div className="ticker-demo">
      <div className="ticker-display">
        <span className="demo-badge">LIVE TELEMETRY</span>
        <div className="ticker-value-wrap">
          <AnimatePresence mode="popLayout">
            <motion.strong
              key={count}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="ticker-number"
            >
              {count.toLocaleString()}
            </motion.strong>
          </AnimatePresence>
          <span className="ticker-unit">req/s</span>
        </div>
      </div>
      <div className="ticker-actions">
        <button type="button" className="sandbox-ctrl-btn" onClick={() => setCount((c) => c + 250)}>
          +250
        </button>
        <button type="button" className="sandbox-ctrl-btn" onClick={() => setCount(1240)}>
          <RotateCcw size={12} aria-hidden="true" /> Reset
        </button>
      </div>
    </div>
  );
}

const STREAM_REPLY = 'WebMCP tools synced · 0 schema errors · Ready for production.';

function StreamingPromptDemo() {
  const [phase, setPhase] = useState('done');
  const [chars, setChars] = useState(STREAM_REPLY.length);

  const runStream = () => {
    setPhase('thinking');
    setChars(0);
  };

  useEffect(() => {
    if (phase !== 'thinking') return undefined;
    const t = window.setTimeout(() => setPhase('streaming'), 600);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'streaming') return undefined;
    const interval = window.setInterval(() => {
      setChars((prev) => {
        if (prev >= STREAM_REPLY.length) {
          window.clearInterval(interval);
          setPhase('done');
          return prev;
        }
        return prev + 2;
      });
    }, 22);
    return () => window.clearInterval(interval);
  }, [phase]);

  return (
    <div className="stream-demo-box">
      <div className="stream-demo-top">
        <span className="stream-badge">
          <Bot size={13} aria-hidden="true" />
          {phase === 'thinking' ? 'Thinking...' : 'AI Output'}
        </span>
        <button type="button" className="sandbox-ctrl-btn" onClick={runStream}>
          <Play size={11} aria-hidden="true" /> Replay
        </button>
      </div>
      <div className="stream-demo-text">
        {phase === 'thinking' ? (
          <span className="shimmer-line">Synthesizing telemetry...</span>
        ) : (
          <span>
            {STREAM_REPLY.slice(0, chars)}
            {phase === 'streaming' && <span className="stream-cursor">|</span>}
          </span>
        )}
      </div>
    </div>
  );
}

function DynamicIslandDemo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="hover-demo-stage-center">
      <motion.div
        layout
        className={expanded ? 'island-pill is-expanded' : 'island-pill'}
        onClick={() => setExpanded((prev) => !prev)}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setExpanded((prev) => !prev);
          }
        }}
      >
        <div className="island-top">
          <span className="live-indicator" aria-hidden="true" />
          <strong>Build #42 Passed</strong>
          <Sparkles size={13} aria-hidden="true" />
        </div>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="island-details"
          >
            <span>0 lint errors · 850ms bundle · Click to collapse</span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

const AI_MICRO_VARIANTS = [
  {
    id: 'hold-confirm',
    title: '01 · Hold-to-Confirm Guard Button',
    tag: 'Safety UX',
    Component: HoldConfirmDemo,
    code: `// Uses requestAnimationFrame onPointerDown and cancels cleanly onPointerUp/Leave
<button onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold}>
  <span style={{ width: \`\${progress}%\` }} />
  {confirmed ? 'Deployed!' : 'Hold 1s to Deploy'}
</button>`,
  },
  {
    id: 'rolling-ticker',
    title: '02 · Rolling Odometer KPI Ticker',
    tag: 'Data Motion',
    Component: RollingCounterDemo,
    code: `<AnimatePresence mode="popLayout">
  <motion.strong key={count} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }}>
    {count.toLocaleString()}
  </motion.strong>
</AnimatePresence>`,
  },
  {
    id: 'ai-stream',
    title: '03 · AI Thinking Shimmer & Stream',
    tag: 'AI Feedback',
    Component: StreamingPromptDemo,
    code: `// Transition from thinking shimmer state to token-sliced streaming cursor
{phase === 'thinking' ? <Shimmer /> : <span>{reply.slice(0, chars)}|</span>}`,
  },
  {
    id: 'dynamic-island',
    title: '04 · Morphing Dynamic Status Pill',
    tag: 'Spring Layout',
    Component: DynamicIslandDemo,
    code: `<motion.div layout transition={{ type: 'spring', stiffness: 360, damping: 28 }}>
  <StatusRow />
  {expanded && <ExpandedDetails />}
</motion.div>`,
  },
];

export default function AiMicroShowcase() {
  return <ComponentCardGrid items={AI_MICRO_VARIANTS} variantClass="is-menus" />;
}
