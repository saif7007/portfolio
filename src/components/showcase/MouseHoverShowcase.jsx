import { useRef, useState } from 'react';
import { ArrowUpRight, MousePointerClick, Sparkles } from 'lucide-react';
import ComponentCardGrid from './ComponentCardGrid';

function TiltGlareDemo() {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(700px) rotateX(0deg) rotateY(0deg)',
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 18;
    const ry = (px - 0.5) * 18;
    setStyle({
      transform: `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale3d(1.02,1.02,1.02)`,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const reset = () => {
    setStyle({
      transform: 'perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      glareX: 50,
      glareY: 50,
      active: false,
    });
  };

  return (
    <div
      ref={cardRef}
      className="hover-demo-tilt"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transform: style.transform }}
    >
      <div
        className="tilt-glare"
        style={{
          opacity: style.active ? 1 : 0,
          background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, var(--accent-soft), transparent 62%)`,
        }}
      />
      <span className="demo-badge">3D TILT + GLARE</span>
      <strong>Move cursor across surface</strong>
      <p>Calculates pointer ratio for smooth 3D rotation &amp; specular highlight.</p>
    </div>
  );
}

function MagneticPullDemo() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.35;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.35;
    setOffset({ x, y });
  };

  return (
    <div className="hover-demo-stage-center">
      <button
        type="button"
        className="magnetic-pill-btn"
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        <Sparkles size={15} aria-hidden="true" />
        <span>Magnetic Action</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

function SpotlightGridDemo() {
  const gridRef = useRef(null);

  const handleMove = (event) => {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;
    gridRef.current.style.setProperty('--sx', `${event.clientX - rect.left}px`);
    gridRef.current.style.setProperty('--sy', `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={gridRef} className="spotlight-mini-grid" onMouseMove={handleMove}>
      {['API Mesh', 'State Core', 'Edge Auth', 'Live Telemetry'].map((label) => (
        <div className="spotlight-mini-cell" key={label}>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function LiquidRippleDemo() {
  const [ripple, setRipple] = useState({ x: 50, y: 50, active: false });

  const handleEnter = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setRipple({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      className={ripple.active ? 'liquid-ripple-box is-active' : 'liquid-ripple-box'}
      onMouseEnter={handleEnter}
      onMouseLeave={() => setRipple((prev) => ({ ...prev, active: false }))}
    >
      <span
        className="liquid-ripple-wave"
        style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }}
        aria-hidden="true"
      />
      <div className="liquid-ripple-content">
        <MousePointerClick size={18} aria-hidden="true" />
        <strong>Entry-Point Ripple</strong>
        <span>Expands from exact cursor entry edge</span>
      </div>
    </div>
  );
}

function KineticSweepDemo() {
  return (
    <button type="button" className="kinetic-sweep-card">
      <div className="kinetic-sweep-bar" aria-hidden="true" />
      <div className="kinetic-text-stack">
        <span className="kinetic-line-primary">Hover to Reveal Action</span>
        <span className="kinetic-line-secondary">Launch Production Component →</span>
      </div>
      <ArrowUpRight size={18} className="kinetic-arrow" aria-hidden="true" />
    </button>
  );
}

function ParallaxLayersDemo() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPos({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div
      className="parallax-stage"
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      <div
        className="parallax-layer layer-back"
        style={{ transform: `translate3d(${pos.x * -14}px, ${pos.y * -14}px, 0)` }}
      >
        LAYER 01 // GRID
      </div>
      <div
        className="parallax-layer layer-mid"
        style={{ transform: `translate3d(${pos.x * 16}px, ${pos.y * 16}px, 0)` }}
      >
        LAYER 02 // CORE
      </div>
      <div
        className="parallax-layer layer-front"
        style={{ transform: `translate3d(${pos.x * 30}px, ${pos.y * 30}px, 0)` }}
      >
        LAYER 03 // FOREGROUND
      </div>
    </div>
  );
}

function HoloFoilDemo() {
  const [foil, setFoil] = useState({ x: 50, y: 50, angle: 120, active: false });

  const handleMove = (event) => {
    const r = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - r.left) / r.width) * 100;
    const py = ((event.clientY - r.top) / r.height) * 100;
    const angle = Math.round(90 + (px - 50) * 1.4);
    setFoil({ x: px, y: py, angle, active: true });
  };

  return (
    <div
      className={foil.active ? 'holo-foil-card is-active' : 'holo-foil-card'}
      onMouseMove={handleMove}
      onMouseLeave={() => setFoil((prev) => ({ ...prev, active: false }))}
      style={{
        '--hx': `${foil.x}%`,
        '--hy': `${foil.y}%`,
        '--ha': `${foil.angle}deg`,
      }}
    >
      <div className="holo-sheen" aria-hidden="true" />
      <span className="demo-badge">PRISM FOIL</span>
      <strong>Holographic Surface</strong>
      <p>Dynamic multi-stop spectral sheen tracking pointer angle.</p>
    </div>
  );
}

function CursorLensDemo() {
  const [lens, setLens] = useState({ x: 50, y: 50, active: false });

  const handleMove = (event) => {
    const r = event.currentTarget.getBoundingClientRect();
    setLens({
      x: ((event.clientX - r.left) / r.width) * 100,
      y: ((event.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  return (
    <div
      className="cursor-lens-box"
      onMouseMove={handleMove}
      onMouseLeave={() => setLens((prev) => ({ ...prev, active: false }))}
    >
      <div className="lens-blurred-layer" aria-hidden="true">
        <span>AUTH_TOKEN // VERIFIED_PROD_READY</span>
        <small>Move cursor to sharpen hidden telemetry</small>
      </div>
      <div
        className="lens-sharp-layer"
        style={{
          clipPath: lens.active ? `circle(44px at ${lens.x}% ${lens.y}%)` : 'circle(0px at 50% 50%)',
        }}
      >
        <span>AUTH_TOKEN // VERIFIED_PROD_READY</span>
        <small>Clip-path spotlight lens decoded</small>
      </div>
    </div>
  );
}

const HOVER_VARIANTS = [
  {
    id: 'tilt',
    title: '01 · 3D Perspective Tilt + Glare',
    tag: 'Pointer Math',
    Component: TiltGlareDemo,
    code: `function TiltCard({ children }) {
  const [tilt, setTilt] = useState('rotateX(0) rotateY(0)');
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - r.top) / r.height) * 18;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 18;
    setTilt(\`perspective(700px) rotateX(\${rx}deg) rotateY(\${ry}deg)\`);
  };
  return <div onMouseMove={onMove} onMouseLeave={() => setTilt('')} style={{ transform: tilt }}>{children}</div>;
}`,
  },
  {
    id: 'magnetic',
    title: '02 · Magnetic Pull Button',
    tag: 'Spring Physics',
    Component: MagneticPullDemo,
    code: `function MagneticButton({ children }) {
  const [xy, setXy] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setXy({
      x: (e.clientX - r.left - r.width / 2) * 0.35,
      y: (e.clientY - r.top - r.height / 2) * 0.35,
    });
  };
  return <button onMouseMove={onMove} onMouseLeave={() => setXy({ x: 0, y: 0 })} style={{ transform: \`translate3d(\${xy.x}px, \${xy.y}px, 0)\` }}>{children}</button>;
}`,
  },
  {
    id: 'spotlight',
    title: '03 · Spotlight Grid Reveal',
    tag: 'CSS Variables',
    Component: SpotlightGridDemo,
    code: `/* Track --sx and --sy on container mousemove */
.spotlight-cell::before {
  background: radial-gradient(220px circle at var(--sx) var(--sy), rgba(46,242,160,0.22), transparent 60%);
}`,
  },
  {
    id: 'ripple',
    title: '04 · Cursor Entry-Point Ripple',
    tag: 'Coordinate Fill',
    Component: LiquidRippleDemo,
    code: `const onEnter = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  setOrigin({
    x: ((e.clientX - r.left) / r.width) * 100,
    y: ((e.clientY - r.top) / r.height) * 100,
  });
};`,
  },
  {
    id: 'kinetic',
    title: '05 · Kinetic Text & Accent Sweep',
    tag: 'Pure CSS',
    Component: KineticSweepDemo,
    code: `.kinetic-card:hover .line-primary { transform: translateY(-120%); opacity: 0; }
.kinetic-card:hover .line-secondary { transform: translateY(0); opacity: 1; }`,
  },
  {
    id: 'parallax',
    title: '06 · Multi-Depth Parallax Stack',
    tag: 'Layered Motion',
    Component: ParallaxLayersDemo,
    code: `// Multiply normalized cursor offset (-0.5..0.5) by layer depth factor
style={{ transform: \`translate3d(\${x * depth}px, \${y * depth}px, 0)\` }}`,
  },
  {
    id: 'holo',
    title: '07 · Holographic Foil Card',
    tag: 'Spectral Gradient',
    Component: HoloFoilDemo,
    code: `.holo-sheen {
  background: linear-gradient(var(--ha), transparent 20%, rgba(46,242,160,0.28) 45%, rgba(255,123,57,0.28) 65%, transparent 85%);
  mix-blend-mode: overlay;
}`,
  },
  {
    id: 'lens',
    title: '08 · Cursor Lens Decoder',
    tag: 'Clip-Path Reveal',
    Component: CursorLensDemo,
    code: `// Sharp overlay masked by CSS clip-path circle at cursor %
style={{ clipPath: \`circle(44px at \${x}% \${y}%)\` }}`,
  },
];

export default function MouseHoverShowcase() {
  return <ComponentCardGrid items={HOVER_VARIANTS} />;
}
