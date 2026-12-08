import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Component,
  ExternalLink,
  Film,
  FolderGit2,
  GitBranch,
  Layers,
  MousePointer2,
  Play,
  Server,
  ShieldAlert,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import hotel1 from '../assets/Hotel-Management/1.webp';
import hotel2 from '../assets/Hotel-Management/2.webp';
import hotel3 from '../assets/Hotel-Management/3.webp';
import hotel4 from '../assets/Hotel-Management/4.webp';
import hotel5 from '../assets/Hotel-Management/5.webp';
import traxx1 from '../assets/Traxx/1.webp';
import traxx2 from '../assets/Traxx/2.webp';
import traxx3 from '../assets/Traxx/3.webp';
import traxx4 from '../assets/Traxx/4.webp';
import traxx5 from '../assets/Traxx/5.webp';
import ProjectGallery from './ProjectGallery';
import InteractiveDesigns from './InteractiveDesigns';
import BackendLab from './BackendLab';
import { executePortfolioTool, PERSONA_PROFILES } from '../utils/webmcp';

const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'fullstack', label: 'Full-Stack & AI' },
  { id: 'uikit', label: 'UI Kits' },
];

const projects = [
  {
    id: 'hotel',
    number: '01',
    category: 'fullstack',
    name: 'Hotel Management Dashboard',
    type: 'Full-Stack & AI · Public Product',
    summary:
      'Unified booking operations, room availability, staff coordination, and financial reporting inside one scannable control surface.',
    challenge:
      'Front-desk and ops teams juggle fast-changing room status, check-ins, and revenue logs across fragmented spreadsheets.',
    contribution:
      'Engineered the end-to-end React UI, Node/Express REST services, and MongoDB persistence for real-time operational clarity.',
    signals: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    repo: 'https://github.com/saif7007/Hotel-management',
    live: 'https://hotel-management-sg.onrender.com/',
    images: [hotel1, hotel2, hotel3, hotel4, hotel5],
    captions: [
      '01 · Live Operations Overview',
      '02 · Room & Availability Matrix',
      '03 · Booking Pipeline & Guests',
      '04 · Staff & Workflow Controls',
      '05 · Analytics & Daily Reports',
    ],
    pipeline: [
      { stage: 'CLIENT UI', title: 'React Workspace', detail: 'Bookings, filters & live room matrix' },
      { stage: 'API GATEWAY', title: 'Express REST', detail: 'Validation, auth & routing' },
      { stage: 'PERSISTENCE', title: 'MongoDB Cluster', detail: 'Rooms, reservations & audit logs' },
      { stage: 'OUTCOME', title: 'Ops Visibility', detail: 'Single source of truth for teams' },
    ],
    codeLens: {
      title: 'Atomic Booking Guard (Express + MongoDB)',
      why: 'Prevents double-booking race conditions by filtering on availability directly inside the atomic update.',
      snippet: `const room = await Room.findOneAndUpdate(
  { _id: roomId, status: 'available' },
  { $set: { status: 'occupied', guestId } },
  { new: true }
);
if (!room) return res.status(409).json({ error: 'Room already assigned' });`,
    },
  },
  {
    id: 'traxx',
    number: '02',
    category: 'enterprise',
    name: 'TRAXX & DHL Asset Management',
    type: 'Enterprise · RCS Tech LLP',
    summary:
      'High-scale enterprise web platform for TRAXX and DHL tracking physical assets globally with strict security and logistics pipelines.',
    challenge:
      'Global asset tracking demands high-throughput data handling and strict compliance without slowing down daily operations teams.',
    contribution:
      'Architected complex frontend state flows integrated with secure enterprise APIs, supporting TRAXX, DHL, and RBL Bank ops.',
    signals: ['Enterprise workflows', 'Secure APIs', 'Data pipelines', 'Frontend logic', 'System Stability'],
    repo: null,
    live: null,
    images: [traxx1, traxx2, traxx3, traxx4, traxx5],
    captions: [
      '01 · Enterprise Command Surface',
      '02 · Asset Telemetry & Tracking',
      '03 · Logistics Workflow Pipeline',
      '04 · Operational Audit & Controls',
      '05 · Reporting & Compliance View',
    ],
    pipeline: [
      { stage: 'INGESTION', title: 'Enterprise Portal', detail: 'Asset scans & global dispatch inputs' },
      { stage: 'SECURITY', title: 'Protected APIs', detail: 'Role-gated & validated payloads' },
      { stage: 'WORKFLOW', title: 'State Engine', detail: 'Multi-step logistics & RBL Bank ops' },
      { stage: 'DELIVERY', title: 'Live Telemetry', detail: 'High-uptime production monitoring' },
    ],
    codeLens: {
      title: 'Resilient Asset Dispatch Pipeline',
      why: 'Normalizes inconsistent scan payloads before state commit and retries transient gateway timeouts cleanly.',
      snippet: `async function dispatchBatch(records) {
  const clean = records.filter((r) => r.assetId && r.hubCode);
  return withRetry(() => apiClient.post('/assets/sync', { items: clean }), {
    attempts: 3,
    backoffMs: 180,
  });
}`,
    },
  },
  {
    id: 'portfolio',
    number: '03',
    category: 'fullstack',
    name: 'AI-Interactive Portfolio & WebMCP Engine',
    type: 'Full-Stack & AI · Open Source',
    summary:
      'Self-inspecting React 19 + Three.js portfolio exposing browser WebMCP tools, voice-to-action navigation, X-Ray blueprint overlays, and a chaos sandbox.',
    challenge:
      'Traditional developer portfolios force visitors to read static grids and lack structured interfaces for emerging browser AI agents.',
    contribution:
      'Built procedural WebGL neural terrain, registered navigator.modelContext tools, and engineered zero-backend interactive simulators.',
    signals: ['React 19', 'Three.js', 'WebMCP', 'Framer Motion', 'Web Speech API'],
    repo: 'https://github.com/saif7007/portfolio',
    live: null,
    images: [],
    captions: [],
    pipeline: [
      { stage: 'SPATIAL 3D', title: 'Procedural R3F', detail: 'Wave terrain & synaptic arcs at 60 FPS' },
      { stage: 'WEBMCP', title: 'Model Context', detail: 'Structured browser tool registration' },
      { stage: 'VOICE + AI', title: 'Director HUD', detail: 'Speech commands & Role-Fit analyzer' },
      { stage: 'X-RAY UI', title: 'Live Blueprint', detail: 'Inspectable section & card architecture' },
    ],
    codeLens: {
      title: 'Browser WebMCP Tool Registration',
      why: 'Safely exposes callable portfolio capabilities to AI agents while degrading gracefully in non-WebMCP browsers.',
      snippet: `export function registerWebMcpTools(handlers) {
  const ctx = navigator?.modelContext;
  if (!ctx?.registerTool) return () => {};
  const reg = ctx.registerTool({
    name: 'navigate_to_section',
    execute: (args) => executePortfolioTool('navigate_to_section', args, handlers),
  });
  return () => reg?.unregister?.();
}`,
    },
  },
  {
    id: 'ui-lab',
    number: '04',
    category: 'uikit',
    name: 'Reusable UI Component Library',
    type: 'UI Kits · 34 Live Patterns',
    summary:
      'A categorized collection of 34 reusable React & CSS UI components across 7 categories—Hover, Side Menus, AI Micro, Controls, Canvas FX, Forms & Feedback.',
    challenge:
      'Teams repeatedly rebuild the same pointer-tilt cards, OTP inputs, upload dropzones, toast queues, and sidebars from scratch.',
    contribution:
      'Packaged zero-dependency, theme-aware interaction components with live sandboxes and 1-click copyable source snippets.',
    signals: ['Hover & Menus (14)', 'AI & Controls (8)', 'Canvas FX (4)', 'Forms & Nav (8)', '1-Click Copy'],
    repo: 'https://github.com/saif7007/portfolio',
    live: null,
    images: [],
    captions: [],
    pipeline: [
      { stage: 'HOVER & NAV', title: '14 Core Patterns', detail: 'Tilt, prism foil, lens, docks & fluid rails' },
      { stage: 'AI & CTRL', title: '8 Motion Utils', detail: 'Hold guard, stream, radial orbit & split slider' },
      { stage: 'CANVAS FX', title: '4 Live Shaders', detail: 'Constellation web, forcefield & text scramble' },
      { stage: 'SAAS FORMS', title: '8 App Widgets', detail: 'OTP, dropzone, tags, stepper, toast & API key' },
    ],
    codeLens: {
      title: 'Reusable Pointer-Tilt Hook Pattern',
      why: 'Derives smooth 3D perspective angles from normalized cursor coordinates with zero external animation libraries.',
      snippet: `const onMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const rx = (0.5 - (e.clientY - r.top) / r.height) * 18;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 18;
  setTilt(\`perspective(700px) rotateX(\${rx}deg) rotateY(\${ry}deg)\`);
};`,
    },
  },
];

const INITIAL_ROOMS = [
  { id: '101', type: 'Deluxe', status: 'available', rate: 3200 },
  { id: '102', type: 'Suite', status: 'occupied', rate: 5400 },
  { id: '104', type: 'Deluxe', status: 'cleaning', rate: 3200 },
  { id: '201', type: 'Executive', status: 'available', rate: 4500 },
];

const INITIAL_ASSETS = [
  { id: 'DHL-DEL-402', hub: 'Delhi Hub', status: 'In Transit' },
  { id: 'TRX-MUM-118', hub: 'Mumbai Core', status: 'Verified' },
  { id: 'RBL-OPS-093', hub: 'RBL Desk', status: 'Delivered' },
];

function HotelMicroApp() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);

  const cycleRoom = (id) => {
    const order = ['available', 'occupied', 'cleaning'];
    setRooms((prev) =>
      prev.map((room) =>
        room.id === id
          ? { ...room, status: order[(order.indexOf(room.status) + 1) % order.length] }
          : room,
      ),
    );
  };

  const occupiedCount = rooms.filter((r) => r.status === 'occupied').length;
  const occupancyPct = Math.round((occupiedCount / rooms.length) * 100);

  return (
    <div className="micro-app" aria-label="Interactive hotel room simulator">
      <div className="micro-app-header">
        <span className="arch-badge">LIVE SANDBOX · 0ms</span>
        <span className="micro-kpi">Occupancy: {occupancyPct}% ({occupiedCount}/{rooms.length})</span>
      </div>
      <p className="micro-hint">Click any room to cycle Available → Occupied → Cleaning</p>
      <div className="micro-room-grid">
        {rooms.map((room) => (
          <button
            key={room.id}
            type="button"
            className={`micro-room-card status-${room.status}`}
            onClick={() => cycleRoom(room.id)}
          >
            <div className="micro-room-top">
              <strong>Room {room.id}</strong>
              <span className="micro-status-pill">{room.status}</span>
            </div>
            <span className="micro-room-meta">
              {room.type} · ₹{room.rate}/night
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function TraxxMicroApp() {
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [query, setQuery] = useState('');

  const cycleAsset = (id) => {
    const order = ['In Transit', 'Verified', 'Delivered'];
    setAssets((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: order[(order.indexOf(a.status) + 1) % order.length] } : a,
      ),
    );
  };

  const filtered = assets.filter(
    (a) =>
      a.id.toLowerCase().includes(query.toLowerCase()) ||
      a.hub.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="micro-app" aria-label="Interactive asset lookup simulator">
      <div className="micro-app-header">
        <span className="arch-badge">ASSET TELEMETRY · DEMO</span>
        <input
          type="text"
          className="micro-search"
          placeholder="Filter ID or hub..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Filter sample assets"
        />
      </div>
      <div className="micro-asset-list">
        {filtered.map((asset) => (
          <button
            key={asset.id}
            type="button"
            className="micro-asset-row"
            onClick={() => cycleAsset(asset.id)}
          >
            <div>
              <strong>{asset.id}</strong>
              <span>{asset.hub}</span>
            </div>
            <span className="micro-status-pill">
              <CheckCircle2 size={12} aria-hidden="true" /> {asset.status}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function WebMcpMicroApp() {
  const [lastResult, setLastResult] = useState(() =>
    executePortfolioTool('get_portfolio_summary', { scope: 'overview' }),
  );

  const runTool = (name, args) => {
    setLastResult(executePortfolioTool(name, args));
  };

  return (
    <div className="micro-app" aria-label="Interactive WebMCP tool tester">
      <div className="micro-app-header">
        <span className="arch-badge">WEBMCP INSPECTOR</span>
        <span className="micro-kpi">{lastResult.latencyMs}ms · OK</span>
      </div>
      <div className="micro-mcp-buttons">
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => runTool('get_portfolio_summary', { scope: 'overview' })}
        >
          get_portfolio_summary()
        </button>
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => runTool('get_projects', { count: 4 })}
        >
          get_projects()
        </button>
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => runTool('get_experience', { company: 'RCS Tech LLP' })}
        >
          get_experience()
        </button>
      </div>
      <pre className="micro-json-out">{JSON.stringify(lastResult.data, null, 2)}</pre>
    </div>
  );
}

function UiLabPreviewCard({ onOpenLab }) {
  return (
    <div className="micro-app ui-lab-teaser" aria-label="Reusable UI Component Library preview">
      <div className="micro-app-header">
        <span className="arch-badge">34 LIVE COMPONENTS</span>
        <span className="micro-kpi">7 Categories · Extensible</span>
      </div>
      <div className="ui-lab-teaser-grid">
        <div className="ui-lab-teaser-tile">
          <MousePointer2 size={16} aria-hidden="true" />
          <strong>14 Hover &amp; Menus + 4 FX</strong>
          <span>Tilt · Foil · Lens · Fluid Rail · Constellation · Scramble</span>
        </div>
        <div className="ui-lab-teaser-tile">
          <Layers size={16} aria-hidden="true" />
          <strong>16 Forms, AI &amp; SaaS Controls</strong>
          <span>OTP · Dropzone · Stepper · Toast Queue · Secret Key · Orbit</span>
        </div>
      </div>
      <button type="button" className="button button-primary ui-lab-launch-btn" onClick={onOpenLab}>
        <Component size={15} aria-hidden="true" />
        <span>Open UI Components Lab (34)</span>
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

function ArchitectureFlow({ pipeline }) {
  return (
    <div className="arch-flow" aria-label="Live system architecture flow">
      <div className="arch-header">
        <span className="arch-badge">LIVE DATA FLOW</span>
        <span className="arch-sub">Request → Validation → Persistence → Ops</span>
      </div>
      <div className="arch-nodes">
        {pipeline.map((node, idx) => (
          <div className="arch-step" key={node.stage}>
            <div className="arch-node-card">
              <span className="arch-stage">{node.stage}</span>
              <strong>{node.title}</strong>
              <p>{node.detail}</p>
            </div>
            {idx < pipeline.length - 1 && (
              <div className="arch-connector" aria-hidden="true">
                <span className="arch-packet" style={{ animationDelay: `${idx * 0.45}s` }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects({
  persona = 'recruiter',
  workTab = 'projects',
  onChangeWorkTab,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [projectCategory, setProjectCategory] = useState('all');
  const [viewModes, setViewModes] = useState({
    hotel: 'reel',
    traxx: 'reel',
    portfolio: 'live',
    'ui-lab': 'live',
  });

  useEffect(() => {
    const defaultMode = PERSONA_PROFILES[persona]?.defaultProjectMode || 'reel';
    setViewModes({
      hotel: defaultMode,
      traxx: defaultMode,
      portfolio: defaultMode === 'reel' ? 'live' : defaultMode,
      'ui-lab': defaultMode === 'reel' ? 'live' : defaultMode,
    });
  }, [persona]);

  const setProjectMode = (id, mode) => {
    setViewModes((prev) => ({ ...prev, [id]: mode }));
  };

  const visibleProjects =
    projectCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === projectCategory);

  return (
    <section className="section-frame work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading-row skills-header-flex">
        <div>
          <div className="section-kicker">
            <span>02</span> // Selected Work &amp; UI Components
          </div>
          <h2 id="work-title">
            {workTab === 'designs' ? (
              <>
                Reusable UI Components<br />
                you can test &amp; copy.
              </>
            ) : workTab === 'backend' ? (
              <>
                Backend Architecture<br />
                you can stress-test live.
              </>
            ) : (
              <>
                Watch the systems,<br />
                test them live.
              </>
            )}
          </h2>
        </div>

        <div className="stack-filter-bar" role="tablist" aria-label="Projects workspace tabs">
          <button
            type="button"
            role="tab"
            aria-selected={workTab === 'projects'}
            className={workTab === 'projects' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => onChangeWorkTab?.('projects')}
          >
            <FolderGit2 size={14} aria-hidden="true" /> Projects ({projects.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workTab === 'designs'}
            className={workTab === 'designs' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => onChangeWorkTab?.('designs')}
          >
            <Component size={14} aria-hidden="true" /> UI Components (34)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workTab === 'backend'}
            className={workTab === 'backend' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => onChangeWorkTab?.('backend')}
          >
            <Server size={14} aria-hidden="true" /> Backend Lab (6)
          </button>
        </div>
      </div>

      {workTab === 'designs' ? (
        <InteractiveDesigns onBackToProjects={() => onChangeWorkTab?.('projects')} />
      ) : workTab === 'backend' ? (
        <BackendLab onBackToProjects={() => onChangeWorkTab?.('projects')} />
      ) : (
        <>
          <div className="project-category-bar" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? projects.length
                  : projects.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={
                    projectCategory === cat.id ? 'project-cat-pill is-active' : 'project-cat-pill'
                  }
                  onClick={() => setProjectCategory(cat.id)}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="projects-stack">
            {visibleProjects.map((project) => {
              const hasImages = project.images.length > 0;
              const mode = viewModes[project.id] || (hasImages ? 'reel' : 'live');

              return (
                <motion.article
                  className="project-card bento-card"
                  key={project.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.48 }}
                >
                  <div className="project-content">
                    <span className="project-type">
                      {project.number} · {project.type}
                    </span>
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <div className="project-mode-tabs" role="tablist" aria-label={`${project.name} views`}>
                      {hasImages && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={mode === 'reel'}
                          className={mode === 'reel' ? 'mode-tab is-active' : 'mode-tab'}
                          onClick={() => setProjectMode(project.id, 'reel')}
                        >
                          <Film size={13} aria-hidden="true" /> Reel
                        </button>
                      )}
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'live'}
                        className={mode === 'live' ? 'mode-tab is-active' : 'mode-tab'}
                        onClick={() => setProjectMode(project.id, 'live')}
                      >
                        <Play size={13} aria-hidden="true" /> Try Live
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'arch'}
                        className={mode === 'arch' ? 'mode-tab is-active' : 'mode-tab'}
                        onClick={() => setProjectMode(project.id, 'arch')}
                      >
                        <GitBranch size={13} aria-hidden="true" /> Architecture
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'code'}
                        className={mode === 'code' ? 'mode-tab is-active' : 'mode-tab'}
                        onClick={() => setProjectMode(project.id, 'code')}
                      >
                        <Terminal size={13} aria-hidden="true" /> Code Lens
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'impact'}
                        className={mode === 'impact' ? 'mode-tab is-active' : 'mode-tab'}
                        onClick={() => setProjectMode(project.id, 'impact')}
                      >
                        <Layers size={13} aria-hidden="true" /> Impact
                      </button>
                    </div>

                    <ul className="project-tags" aria-label="Technologies and strengths">
                      {project.signals.map((signal) => (
                        <li key={signal}>{signal}</li>
                      ))}
                    </ul>

                    <div className="project-actions">
                      {project.id === 'ui-lab' && (
                        <button
                          type="button"
                          className="button button-primary"
                          onClick={() => onChangeWorkTab?.('designs')}
                        >
                          <Sparkles size={16} aria-hidden="true" /> Open UI Components (34)
                        </button>
                      )}
                      {project.repo && project.id !== 'ui-lab' && (
                        <a className="button button-primary" href={project.repo} target="_blank" rel="noreferrer">
                          <Code2 size={17} aria-hidden="true" /> Source
                        </a>
                      )}
                      {project.live && (
                        <a className="button button-secondary" href={project.live} target="_blank" rel="noreferrer">
                          <ExternalLink size={17} aria-hidden="true" /> Live App
                        </a>
                      )}
                      {!project.repo && (
                        <span className="confidential-note">Enterprise internal system · Confidential source</span>
                      )}
                    </div>
                  </div>

                  <div className="project-visual">
                    {mode === 'reel' && hasImages && (
                      <ProjectGallery
                        images={project.images}
                        captions={project.captions}
                        altPrefix={project.name}
                      />
                    )}
                    {mode === 'live' && project.id === 'hotel' && <HotelMicroApp />}
                    {mode === 'live' && project.id === 'traxx' && <TraxxMicroApp />}
                    {mode === 'live' && project.id === 'portfolio' && <WebMcpMicroApp />}
                    {mode === 'live' && project.id === 'ui-lab' && (
                      <UiLabPreviewCard onOpenLab={() => onChangeWorkTab?.('designs')} />
                    )}
                    {mode === 'arch' && <ArchitectureFlow pipeline={project.pipeline} />}
                    {mode === 'code' && (
                      <div className="code-lens-panel">
                        <div className="code-lens-header">
                          <span className="arch-badge">CODE LENS</span>
                          <strong>{project.codeLens.title}</strong>
                        </div>
                        <pre className="code-lens-pre">{project.codeLens.snippet}</pre>
                        <p className="code-lens-why">{project.codeLens.why}</p>
                      </div>
                    )}
                    {mode === 'impact' && (
                      <div className="impact-panel">
                        <div className="impact-block">
                          <span className="impact-label">
                            <ShieldAlert size={14} aria-hidden="true" /> THE CHALLENGE
                          </span>
                          <p>{project.challenge}</p>
                        </div>
                        <div className="impact-block is-solution">
                          <span className="impact-label">
                            <Zap size={14} aria-hidden="true" /> SYSTEM ENGINEERED
                          </span>
                          <p>{project.contribution}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
