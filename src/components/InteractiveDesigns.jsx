import { useState } from 'react';
import { Layers, MousePointer2, PanelLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import MouseHoverShowcase from './showcase/MouseHoverShowcase';
import SideMenuShowcase from './showcase/SideMenuShowcase';

export default function InteractiveDesigns() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <section
      className="section-frame designs-section"
      id="designs"
      aria-labelledby="designs-title"
    >
      <div className="section-heading-row skills-header-flex">
        <div>
          <div className="section-kicker">
            <span>02</span> // Interactive Designs · Reusable Component Lab
          </div>
          <h2 id="designs-title">
            Interactive UI patterns<br />
            you can test &amp; copy.
          </h2>
          <p className="designs-subtitle">
            Live, zero-dependency React &amp; CSS interaction building blocks. Hover, click, collapse,
            and copy any pattern directly into your project.
          </p>
        </div>

        <div className="stack-filter-bar" role="tablist" aria-label="Component design categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={activeCategory === 'all' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => setActiveCategory('all')}
          >
            <Layers size={13} aria-hidden="true" /> All (10)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'hover'}
            className={activeCategory === 'hover' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => setActiveCategory('hover')}
          >
            <MousePointer2 size={13} aria-hidden="true" /> Mouse Hover Effects (6)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'menus'}
            className={activeCategory === 'menus' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => setActiveCategory('menus')}
          >
            <PanelLeft size={13} aria-hidden="true" /> Side Menu Designs (4)
          </button>
        </div>
      </div>

      {(activeCategory === 'all' || activeCategory === 'hover') && (
        <motion.div
          className="designs-group-block"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4 }}
        >
          <div className="designs-group-header">
            <span className="arch-badge">01 // MOUSE HOVER EFFECTS</span>
            <span className="designs-group-note">
              Pointer tilt, magnetic pull, spotlight borders, entry ripples, kinetic sweeps &amp; depth parallax
            </span>
          </div>
          <MouseHoverShowcase />
        </motion.div>
      )}

      {(activeCategory === 'all' || activeCategory === 'menus') && (
        <motion.div
          className="designs-group-block"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4 }}
        >
          <div className="designs-group-header">
            <span className="arch-badge">02 // SIDE MENU DESIGNS</span>
            <span className="designs-group-note">
              Collapsible icon rails, spatial floating docks, nested accordions &amp; command-search sidebars
            </span>
          </div>
          <SideMenuShowcase />
        </motion.div>
      )}
    </section>
  );
}
