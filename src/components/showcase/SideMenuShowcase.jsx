import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  FolderKanban,
  Home,
  Layers,
  Search,
  Settings,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';

function CollapsibleRailDemo() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState('Overview');

  const items = [
    { label: 'Overview', icon: Home },
    { label: 'Projects', icon: FolderKanban },
    { label: 'Telemetry', icon: Activity },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <div className="menu-preview-shell">
      <aside className={collapsed ? 'demo-rail is-collapsed' : 'demo-rail'}>
        <div className="demo-rail-top">
          {!collapsed && <span className="demo-rail-brand">NEXUS_UI</span>}
          <button
            type="button"
            className="demo-rail-toggle"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        <nav className="demo-rail-list" aria-label="Collapsible rail demo">
          {items.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className={active === label ? 'demo-rail-item is-active' : 'demo-rail-item'}
              onClick={() => setActive(label)}
              title={collapsed ? label : undefined}
            >
              <Icon size={15} aria-hidden="true" />
              {!collapsed && <span>{label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <div className="menu-preview-canvas">
        <span className="demo-badge">ACTIVE VIEW</span>
        <strong>{active}</strong>
        <p>Click the collapse button to toggle 58px icon-only rail ↔ 172px full menu.</p>
      </div>
    </div>
  );
}

function FloatingDockMenuDemo() {
  const [active, setActive] = useState('AI Studio');
  const items = [
    { label: 'Home', icon: Home },
    { label: 'AI Studio', icon: Sparkles },
    { label: 'Analytics', icon: BarChart3 },
    { label: 'Security', icon: Shield },
    { label: 'Team', icon: Users },
  ];

  return (
    <div className="menu-preview-shell is-dock-bg">
      <nav className="demo-floating-dock" aria-label="Floating dock sidebar demo">
        {items.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className={active === label ? 'dock-item is-active' : 'dock-item'}
            onClick={() => setActive(label)}
            aria-label={label}
            title={label}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="dock-tooltip">{label}</span>
          </button>
        ))}
      </nav>

      <div className="menu-preview-canvas">
        <span className="demo-badge">SPATIAL DOCK</span>
        <strong>{active}</strong>
        <p>Detached floating rail with hover scale magnification and tooltip labels.</p>
      </div>
    </div>
  );
}

function NestedAccordionDemo() {
  const [openGroup, setOpenGroup] = useState('ops');
  const [selected, setSelected] = useState('Asset Dispatch');

  const groups = [
    {
      id: 'ops',
      label: 'Operations',
      icon: Layers,
      badge: '3',
      children: ['Asset Dispatch', 'Live Fleet', 'Compliance Logs'],
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      badge: '2',
      children: ['Revenue Pulse', 'Latency p95'],
    },
  ];

  return (
    <div className="menu-preview-shell">
      <aside className="demo-accordion-nav">
        {groups.map((group) => {
          const GroupIcon = group.icon;
          const isOpen = openGroup === group.id;
          return (
            <div className="acc-group" key={group.id}>
              <button
                type="button"
                className="acc-trigger"
                onClick={() => setOpenGroup(isOpen ? '' : group.id)}
                aria-expanded={isOpen}
              >
                <span className="acc-title-wrap">
                  <GroupIcon size={14} aria-hidden="true" />
                  <span>{group.label}</span>
                </span>
                <span className="acc-right">
                  <span className="acc-count">{group.badge}</span>
                  <ChevronDown
                    size={13}
                    className={isOpen ? 'acc-chevron is-open' : 'acc-chevron'}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isOpen && (
                <div className="acc-children">
                  {group.children.map((child) => (
                    <button
                      key={child}
                      type="button"
                      className={selected === child ? 'acc-child is-active' : 'acc-child'}
                      onClick={() => setSelected(child)}
                    >
                      {child}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </aside>

      <div className="menu-preview-canvas">
        <span className="demo-badge">NESTED ROUTE</span>
        <strong>{selected}</strong>
        <p>Expandable enterprise hierarchy with group counters &amp; active route highlight.</p>
      </div>
    </div>
  );
}

function SearchFilterSidebarDemo() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('TRAXX Gateway');

  const routes = [
    { name: 'TRAXX Gateway', status: 'live' },
    { name: 'Hotel Matrix', status: 'live' },
    { name: 'RBL Ops Audit', status: 'sync' },
    { name: 'WebMCP Schema', status: 'live' },
  ];

  const filtered = routes.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="menu-preview-shell">
      <aside className="demo-search-nav">
        <div className="demo-search-box">
          <Search size={13} aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter menu..."
            aria-label="Filter sidebar items"
          />
        </div>

        <div className="demo-search-list">
          {filtered.map((item) => (
            <button
              key={item.name}
              type="button"
              className={selected === item.name ? 'demo-search-item is-active' : 'demo-search-item'}
              onClick={() => setSelected(item.name)}
            >
              <span className={`status-dot-mini is-${item.status}`} aria-hidden="true" />
              <span>{item.name}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <span className="demo-search-empty">No matching routes</span>
          )}
        </div>
      </aside>

      <div className="menu-preview-canvas">
        <span className="demo-badge">FILTERABLE SIDEBAR</span>
        <strong>{selected}</strong>
        <p>Type in the sidebar input to filter routes with live status indicators.</p>
      </div>
    </div>
  );
}

const MENU_VARIANTS = [
  {
    id: 'rail',
    title: '01 · Collapsible Icon-Rail Sidebar',
    tag: 'Workspace UI',
    Component: CollapsibleRailDemo,
    code: `function CollapsibleSidebar({ items }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside style={{ width: collapsed ? 58 : 180, transition: 'width 240ms ease' }}>
      <button onClick={() => setCollapsed((c) => !c)}>Toggle</button>
      {items.map((item) => (
        <a key={item.id}>{item.icon} {!collapsed && item.label}</a>
      ))}
    </aside>
  );
}`,
  },
  {
    id: 'dock',
    title: '02 · Floating Glass Dock Sidebar',
    tag: 'Spatial Rail',
    Component: FloatingDockMenuDemo,
    code: `.floating-dock-item { transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1); }
.floating-dock-item:hover { transform: scale(1.18) translateX(4px); }`,
  },
  {
    id: 'accordion',
    title: '03 · Nested Multi-Level Accordion',
    tag: 'Enterprise Nav',
    Component: NestedAccordionDemo,
    code: `function AccordionGroup({ label, children, isOpen, onToggle }) {
  return (
    <div>
      <button aria-expanded={isOpen} onClick={onToggle}>{label}</button>
      {isOpen && <div className="sub-routes">{children}</div>}
    </div>
  );
}`,
  },
  {
    id: 'search',
    title: '04 · Command-Search Filter Sidebar',
    tag: 'AI SaaS Nav',
    Component: SearchFilterSidebarDemo,
    code: `const visibleRoutes = routes.filter((r) =>
  r.name.toLowerCase().includes(query.toLowerCase())
);`,
  },
];

export default function SideMenuShowcase() {
  const [openCodeId, setOpenCodeId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const copySnippet = async (id, code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="showcase-grid is-menus">
      {MENU_VARIANTS.map(({ id, title, tag, Component, code }) => (
        <article className="bento-card showcase-card" key={id}>
          <div className="showcase-card-head">
            <div>
              <span className="showcase-tag">{tag}</span>
              <h3>{title}</h3>
            </div>
            <div className="showcase-card-actions">
              <button
                type="button"
                className="showcase-icon-btn"
                onClick={() => setOpenCodeId((prev) => (prev === id ? null : id))}
                aria-expanded={openCodeId === id}
                title="Toggle code snippet"
              >
                <Code2 size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="showcase-icon-btn"
                onClick={() => copySnippet(id, code)}
                title="Copy reusable code"
              >
                {copiedId === id ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="showcase-stage is-menu-stage">
            <Component />
          </div>

          {openCodeId === id && (
            <pre className="showcase-code-drawer">{code}</pre>
          )}
        </article>
      ))}
    </div>
  );
}
