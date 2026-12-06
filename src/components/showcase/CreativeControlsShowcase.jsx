import { useState } from 'react';
import { Code2, Copy, Eye, Plus, Rocket, Share2, Sparkles, X } from 'lucide-react';
import { motion } from 'framer-motion';
import ComponentCardGrid from './ComponentCardGrid';

function RadialOrbitDemo() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState('Deploy');

  const actions = [
    { label: 'Deploy', icon: Rocket, angle: -155 },
    { label: 'Inspect', icon: Eye, angle: -120 },
    { label: 'Code', icon: Code2, angle: -90 },
    { label: 'Copy', icon: Copy, angle: -60 },
    { label: 'Share', icon: Share2, angle: -25 },
  ];

  return (
    <div className="radial-stage">
      <span className="radial-status">Selected: {picked}</span>
      <div className="radial-hub-wrap">
        {actions.map(({ label, icon: Icon, angle }) => {
          const rad = (angle * Math.PI) / 180;
          const radius = open ? 66 : 0;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;

          return (
            <button
              key={label}
              type="button"
              className={open ? 'radial-orb is-open' : 'radial-orb'}
              style={{
                transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${open ? 1 : 0.3})`,
              }}
              onClick={() => setPicked(label)}
              title={label}
              aria-label={label}
            >
              <Icon size={14} aria-hidden="true" />
            </button>
          );
        })}

        <button
          type="button"
          className={open ? 'radial-center-btn is-open' : 'radial-center-btn'}
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle radial menu"
        >
          {open ? <X size={16} /> : <Plus size={16} />}
        </button>
      </div>
    </div>
  );
}

function SplitCompareDemo() {
  const [split, setSplit] = useState(56);

  return (
    <div className="split-compare-wrap">
      <div className="split-compare-box">
        <div className="split-side is-before">
          <span className="demo-badge">BEFORE</span>
          <strong>Static Card Grid</strong>
          <p>Fixed copy · No live state</p>
        </div>

        <div className="split-side is-after" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <span className="demo-badge">AFTER</span>
          <strong>AI-Interactive UI</strong>
          <p>Live telemetry · Copyable code</p>
        </div>

        <div className="split-divider-line" style={{ left: `${split}%` }} aria-hidden="true" />
      </div>

      <input
        type="range"
        min="10"
        max="90"
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        className="split-range-slider"
        aria-label="Adjust before and after comparison"
      />
    </div>
  );
}

function TactileSwitchDemo() {
  const envs = ['Staging', 'Canary', 'Production'];
  const [env, setEnv] = useState('Production');

  return (
    <div className="tactile-switch-stage">
      <div className="tactile-track" role="tablist" aria-label="Deployment environment">
        {envs.map((item) => {
          const active = env === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              className={active ? 'tactile-tab is-active' : 'tactile-tab'}
              onClick={() => setEnv(item)}
            >
              {active && (
                <motion.span
                  layoutId="tactile-pill"
                  className="tactile-pill-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="tactile-tab-label">{item}</span>
            </button>
          );
        })}
      </div>
      <span className="tactile-readout">Active Channel: {env.toUpperCase()}</span>
    </div>
  );
}

function CommandChipBuilderDemo() {
  const options = ['React', 'Node.js', 'Three.js', 'WebMCP', 'MongoDB'];
  const [selected, setSelected] = useState(['React', 'WebMCP']);

  const toggle = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  return (
    <div className="chip-builder-stage">
      <div className="chip-builder-row">
        {options.map((opt) => {
          const on = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              className={on ? 'ai-chip is-active' : 'ai-chip'}
              onClick={() => toggle(opt)}
            >
              <Sparkles size={11} aria-hidden="true" /> {opt}
            </button>
          );
        })}
      </div>
      <div className="chip-builder-output">
        <code>
          npx create-nexus-app {selected.map((s) => `--${s.toLowerCase().replace('.', '')}`).join(' ') || '--minimal'}
        </code>
      </div>
    </div>
  );
}

const CREATIVE_CONTROL_VARIANTS = [
  {
    id: 'radial-orbit',
    title: '01 · Orbital Radial Action Menu',
    tag: 'Trig Geometry',
    Component: RadialOrbitDemo,
    code: `// Position each orb on an arc with Math.cos / Math.sin
const rad = (angle * Math.PI) / 180;
const x = Math.cos(rad) * radius;
const y = Math.sin(rad) * radius;`,
  },
  {
    id: 'split-compare',
    title: '02 · Before / After Split Comparator',
    tag: 'Clip-Path Slider',
    Component: SplitCompareDemo,
    code: `<div style={{ clipPath: \`inset(0 \${100 - split}% 0 0)\` }}>
  <AfterLayer />
</div>
<input type="range" value={split} onChange={(e) => setSplit(e.target.value)} />`,
  },
  {
    id: 'tactile-switch',
    title: '03 · Tactile Spring Segmented Control',
    tag: 'Framer Motion',
    Component: TactileSwitchDemo,
    code: `{active && (
  <motion.span layoutId="tactile-pill" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
)}`,
  },
  {
    id: 'command-builder',
    title: '04 · Interactive CLI Flag Builder',
    tag: 'Developer UX',
    Component: CommandChipBuilderDemo,
    code: `const cli = selected.map((s) => \`--\${s.toLowerCase()}\`).join(' ');`,
  },
];

export default function CreativeControlsShowcase() {
  return <ComponentCardGrid items={CREATIVE_CONTROL_VARIANTS} variantClass="is-menus" />;
}
