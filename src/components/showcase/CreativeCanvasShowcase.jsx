import { useEffect, useRef, useState } from 'react';
import { Activity, Sparkles } from 'lucide-react';
import ComponentCardGrid from './ComponentCardGrid';

function ConstellationCanvasDemo() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let frameId = null;

    const nodes = Array.from({ length: 20 }, (_, idx) => ({
      x: ((idx * 53) % 260) + 15,
      y: ((idx * 37) % 150) + 15,
      vx: ((idx % 3) - 1) * 0.42 + 0.18,
      vy: (((idx + 1) % 3) - 1) * 0.35 + 0.14,
    }));

    const render = () => {
      const w = (canvas.width = canvas.offsetWidth);
      const h = (canvas.height = canvas.offsetHeight);
      const accent =
        getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() ||
        '#2ef2a0';

      ctx.clearRect(0, 0, w, h);

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 8 || n.x > w - 8) n.vx *= -1;
        if (n.y < 8 || n.y > h - 8) n.vy *= -1;
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 78) {
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - dist / 78) * 0.45;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        const pdx = nodes[i].x - pointerRef.current.x;
        const pdy = nodes[i].y - pointerRef.current.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 95) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - pdist / 95) * 0.85;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.9;
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="constellation-wrap">
      <canvas
        ref={canvasRef}
        className="constellation-canvas"
        onMouseMove={(event) => {
          const r = event.currentTarget.getBoundingClientRect();
          pointerRef.current = { x: event.clientX - r.left, y: event.clientY - r.top };
        }}
        onMouseLeave={() => {
          pointerRef.current = { x: -999, y: -999 };
        }}
      />
      <span className="constellation-hint">Move cursor to connect nodes</span>
    </div>
  );
}

function ForcefieldGridDemo() {
  const [cursor, setCursor] = useState(null);
  const cols = 7;
  const rows = 4;

  const handleMove = (event) => {
    const r = event.currentTarget.getBoundingClientRect();
    setCursor({ x: event.clientX - r.left, y: event.clientY - r.top, w: r.width, h: r.height });
  };

  return (
    <div
      className="forcefield-grid"
      onMouseMove={handleMove}
      onMouseLeave={() => setCursor(null)}
    >
      {Array.from({ length: rows * cols }).map((_, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        let tx = 0;
        let ty = 0;
        let active = false;

        if (cursor) {
          const cx = ((col + 0.5) / cols) * cursor.w;
          const cy = ((row + 0.5) / rows) * cursor.h;
          const dx = cx - cursor.x;
          const dy = cy - cursor.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 72 && dist > 1) {
            const push = ((72 - dist) / 72) * 14;
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
            active = true;
          }
        }

        return (
          <span
            key={idx}
            className={active ? 'force-dot is-pushed' : 'force-dot'}
            style={{ transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)` }}
          />
        );
      })}
    </div>
  );
}

const TARGET_TEXT = 'SAIF_KHAN // PRODUCTION';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%';

function TextScrambleDemo() {
  const [display, setDisplay] = useState(TARGET_TEXT);
  const timerRef = useRef(null);

  const triggerScramble = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = window.setInterval(() => {
      setDisplay(
        TARGET_TEXT.split('')
          .map((char, idx) => {
            if (char === ' ' || char === '/' || char === '_') return char;
            if (idx < iteration) return TARGET_TEXT[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(''),
      );
      iteration += 0.55;
      if (iteration >= TARGET_TEXT.length) {
        window.clearInterval(timerRef.current);
        setDisplay(TARGET_TEXT);
      }
    }, 26);
  };

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
  }, []);

  return (
    <button
      type="button"
      className="scramble-stage"
      onMouseEnter={triggerScramble}
      onClick={triggerScramble}
    >
      <span className="demo-badge">HOVER OR CLICK TO DECODE</span>
      <strong className="scramble-output">{display}</strong>
      <small>Character-by-character cipher lock effect</small>
    </button>
  );
}

function SignalSpectrumDemo() {
  const [boost, setBoost] = useState(false);

  return (
    <div className="spectrum-stage">
      <div className="spectrum-top">
        <span className="stream-badge">
          <Activity size={13} aria-hidden="true" />
          {boost ? 'PEAK // OVERDRIVE' : 'SIGNAL // NOMINAL'}
        </span>
        <button
          type="button"
          className={boost ? 'sandbox-ctrl-btn is-chaos' : 'sandbox-ctrl-btn'}
          onClick={() => setBoost((prev) => !prev)}
        >
          <Sparkles size={11} aria-hidden="true" />
          {boost ? 'Boost On' : 'Boost'}
        </button>
      </div>

      <div className={boost ? 'spectrum-bars is-boosted' : 'spectrum-bars'} aria-hidden="true">
        {Array.from({ length: 16 }).map((_, idx) => (
          <span
            key={idx}
            className="spectrum-bar"
            style={{ animationDelay: `${(idx % 5) * 0.12}s` }}
          />
        ))}
      </div>
    </div>
  );
}

const CREATIVE_CANVAS_VARIANTS = [
  {
    id: 'constellation',
    title: '01 · Interactive Constellation Canvas',
    tag: 'HTML5 Canvas',
    Component: ConstellationCanvasDemo,
    code: `// Draw dynamic edges when pointer distance < threshold
if (Math.hypot(node.x - ptr.x, node.y - ptr.y) < 95) {
  ctx.moveTo(node.x, node.y);
  ctx.lineTo(ptr.x, ptr.y);
}`,
  },
  {
    id: 'forcefield',
    title: '02 · Magnetic Forcefield Dot Matrix',
    tag: 'Radial Repulsion',
    Component: ForcefieldGridDemo,
    code: `const dist = Math.hypot(dx, dy);
if (dist < 72) {
  const push = ((72 - dist) / 72) * 14;
  tx = (dx / dist) * push; ty = (dy / dist) * push;
}`,
  },
  {
    id: 'scramble',
    title: '03 · Cipher Text Scramble Decoder',
    tag: 'Kinetic Type',
    Component: TextScrambleDemo,
    code: `TARGET.split('').map((ch, idx) =>
  idx < iteration ? TARGET[idx] : GLYPHS[Math.random() * GLYPHS.length | 0]
).join('');`,
  },
  {
    id: 'spectrum',
    title: '04 · Reactive Signal Spectrum',
    tag: 'Telemetry FX',
    Component: SignalSpectrumDemo,
    code: `.spectrum-bar { animation: wavePulse 0.9s ease-in-out infinite alternate; }
.is-boosted .spectrum-bar { animation-duration: 0.35s; }`,
  },
];

export default function CreativeCanvasShowcase() {
  return <ComponentCardGrid items={CREATIVE_CANVAS_VARIANTS} variantClass="is-menus" />;
}
