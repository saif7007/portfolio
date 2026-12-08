import { useState } from 'react';
import {
  ArrowLeft,
  BellRing,
  Bot,
  FileSpreadsheet,
  Layers,
  MousePointer2,
  PanelLeft,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import MouseHoverShowcase from './showcase/MouseHoverShowcase';
import SideMenuShowcase from './showcase/SideMenuShowcase';
import AiMicroShowcase from './showcase/AiMicroShowcase';
import CreativeControlsShowcase from './showcase/CreativeControlsShowcase';
import CreativeCanvasShowcase from './showcase/CreativeCanvasShowcase';
import DataFormsShowcase from './showcase/DataFormsShowcase';
import FeedbackNavShowcase from './showcase/FeedbackNavShowcase';

// Add new UI component categories here in the future; tabs & counts update automatically.
const COMPONENT_CATEGORIES = [
  {
    id: 'hover',
    label: 'Mouse Hover Effects',
    badge: '01 // MOUSE HOVER EFFECTS',
    note: '3D tilt, magnetic pull, spotlight borders, entry ripples, kinetic sweeps, parallax, prism foil & decoder lens',
    count: 8,
    icon: MousePointer2,
    Component: MouseHoverShowcase,
  },
  {
    id: 'menus',
    label: 'Side Menu Patterns',
    badge: '02 // SIDE MENU PATTERNS',
    note: 'Collapsible icon rails, floating docks, accordions, search nav, dual-pane switcher & fluid spring rail',
    count: 6,
    icon: PanelLeft,
    Component: SideMenuShowcase,
  },
  {
    id: 'ai-micro',
    label: 'AI & Micro-Interactions',
    badge: '03 // AI & MICRO-INTERACTIONS',
    note: 'Hold-to-confirm guardrails, rolling odometer tickers, AI thinking stream & morphing dynamic pill',
    count: 4,
    icon: Bot,
    Component: AiMicroShowcase,
  },
  {
    id: 'controls',
    label: 'Creative Controls',
    badge: '04 // CREATIVE CONTROLS & SLIDERS',
    note: 'Orbital radial action menu, before/after split comparator, spring segmented switch & CLI flag builder',
    count: 4,
    icon: Sliders,
    Component: CreativeControlsShowcase,
  },
  {
    id: 'canvas-fx',
    label: 'Canvas & Creative FX',
    badge: '05 // CANVAS & CREATIVE FX',
    note: 'Interactive constellation canvas, forcefield dot matrix, cipher text scramble & reactive signal spectrum',
    count: 4,
    icon: Sparkles,
    Component: CreativeCanvasShowcase,
  },
  {
    id: 'data-forms',
    label: 'Data, Forms & Inputs',
    badge: '06 // DATA, FORMS & INPUTS',
    note: 'Smart tag pills, drag-and-drop file upload, auto-focus OTP verification & Notion-style inline edit cell',
    count: 4,
    icon: FileSpreadsheet,
    Component: DataFormsShowcase,
  },
  {
    id: 'feedback-nav',
    label: 'Overlays & Feedback',
    badge: '07 // NAVIGATION, OVERLAYS & FEEDBACK',
    note: 'Multi-step workflow stepper, dismissible toast queue, searchable command bar & maskable API secret key',
    count: 4,
    icon: BellRing,
    Component: FeedbackNavShowcase,
  },
];

const TOTAL_COMPONENT_COUNT = COMPONENT_CATEGORIES.reduce((sum, cat) => sum + cat.count, 0);

export default function InteractiveDesigns({ onBackToProjects }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? COMPONENT_CATEGORIES
      : COMPONENT_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <div className="designs-workspace" aria-label="Reusable UI Components library">
      <div className="designs-toolbar">
        <div className="designs-toolbar-left">
          {onBackToProjects && (
            <button type="button" className="designs-back-btn" onClick={onBackToProjects}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Projects</span>
            </button>
          )}
          <p className="designs-subtitle">
            {TOTAL_COMPONENT_COUNT} categorized React &amp; CSS UI components across {COMPONENT_CATEGORIES.length} categories. Test live and copy code into any project.
          </p>
        </div>

        <div className="stack-filter-bar" role="tablist" aria-label="UI component categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={activeCategory === 'all' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => setActiveCategory('all')}
          >
            <Layers size={13} aria-hidden="true" /> All ({TOTAL_COMPONENT_COUNT})
          </button>
          {COMPONENT_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={
                  activeCategory === category.id ? 'stack-filter-btn is-active' : 'stack-filter-btn'
                }
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon size={13} aria-hidden="true" /> {category.label} ({category.count})
              </button>
            );
          })}
        </div>
      </div>

      {visibleCategories.map((category) => {
        const CategoryShowcase = category.Component;
        return (
          <motion.div
            key={category.id}
            className="designs-group-block"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3 }}
          >
            <div className="designs-group-header">
              <span className="arch-badge">{category.badge}</span>
              <span className="designs-group-note">{category.note}</span>
            </div>
            <CategoryShowcase />
          </motion.div>
        );
      })}
    </div>
  );
}
