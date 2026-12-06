import { useEffect, useState } from 'react';
import { Activity, Database, LayoutDashboard, Workflow } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const lenses = {
  frontend: {
    label: '01 / Interface',
    icon: LayoutDashboard,
    headline: 'Dense ops made scannable',
    caption: 'Live state, zero clutter, responsive across desktop & field tablets.',
    metrics: [
      { k: 'Render', v: '60 FPS' },
      { k: 'State', v: 'Predictable' },
      { k: 'Motion', v: 'Purposeful' },
    ],
    bars: [88, 94, 76, 98, 91],
  },
  backend: {
    label: '02 / API & Data',
    icon: Database,
    headline: 'Resilient service boundaries',
    caption: 'Validated REST endpoints, clean schemas, and dependable persistence.',
    metrics: [
      { k: 'Payload', v: 'Validated' },
      { k: 'Stores', v: 'Mongo + SQL' },
      { k: 'Auth', v: 'Role-Gated' },
    ],
    bars: [92, 85, 96, 89, 95],
  },
  delivery: {
    label: '03 / Workflow',
    icon: Workflow,
    headline: 'Built from the hand-off out',
    caption: 'Every screen maps to how real teams approve, track, and resolve work.',
    metrics: [
      { k: 'Discovery', v: 'Ops-First' },
      { k: 'QA', v: 'End-to-End' },
      { k: 'Uptime', v: 'Production' },
    ],
    bars: [95, 90, 87, 93, 97],
  },
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState('frontend');
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion || !autoCycle) return undefined;
    const keys = Object.keys(lenses);
    const timer = window.setInterval(() => {
      setActiveKey((prev) => keys[(keys.indexOf(prev) + 1) % keys.length]);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, autoCycle]);

  const active = lenses[activeKey];
  const ActiveIcon = active.icon;

  return (
    <section className="section-frame about-section" id="about" aria-labelledby="about-title">
      <div className="section-kicker">
        <span>01</span> // Engineering Lens · Auto-Simulating
      </div>

      <div className="about-layout">
        <div className="section-intro">
          <h2 id="about-title">
            Connective tissue<br />
            behind good operations.
          </h2>
          <p>
            At RCS Tech LLP, I build applications where clarity and reliability matter—turning complicated
            business processes into interfaces people navigate with confidence.
          </p>

          <div className="lens-stat-strip">
            <div className="lens-stat">
              <strong>RCS Tech LLP</strong>
              <span>Enterprise Full-Stack</span>
            </div>
            <div className="lens-stat">
              <strong>TRAXX · DHL · RBL</strong>
              <span>Production Delivery</span>
            </div>
          </div>
        </div>

        <div className="bento-card lens-simulator">
          <div className="capability-tabs" role="tablist" aria-label="Engineering capabilities">
            {Object.entries(lenses).map(([key, item]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeKey === key}
                className={activeKey === key ? 'capability-tab is-active' : 'capability-tab'}
                onClick={() => {
                  setAutoCycle(false);
                  setActiveKey(key);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              className="lens-stage"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
            >
              <div className="lens-stage-top">
                <div className="lens-stage-title">
                  <span className="skill-icon compact-icon">
                    <ActiveIcon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{active.headline}</h3>
                    <p>{active.caption}</p>
                  </div>
                </div>
                <span className="lens-live-pill">
                  <Activity size={12} aria-hidden="true" /> {autoCycle ? 'AUTO' : 'LOCKED'}
                </span>
              </div>

              <div className="lens-bars" aria-hidden="true">
                {active.bars.map((height, idx) => (
                  <div className="lens-bar-track" key={idx}>
                    <motion.div
                      className="lens-bar-fill"
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                    />
                  </div>
                ))}
              </div>

              <div className="lens-metrics-grid">
                {active.metrics.map((m) => (
                  <div className="lens-metric-box" key={m.k}>
                    <span>{m.k}</span>
                    <strong>{m.v}</strong>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
