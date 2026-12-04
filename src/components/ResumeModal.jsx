import { useEffect, useState } from 'react';
import { Download, Mail, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const TAILORED_SUMMARIES = {
  general:
    'Full-stack Developer at RCS Tech LLP with experience architecting enterprise asset-tracking web platforms (TRAXX, DHL), banking client operations (RBL Bank), and React + Node.js/MongoDB/SQL business systems.',
  enterprise:
    'Enterprise-focused Full-stack Engineer specializing in resilient workflows, secure REST APIs, production stability, and client operations across logistics (TRAXX, DHL) and banking (RBL Bank) environments.',
  frontend:
    'Product-minded Frontend & Full-stack Engineer crafting responsive React, Next.js, Three.js, and Framer Motion interfaces that turn dense operational workflows into calm, high-clarity workspaces.',
};

export default function ResumeModal({ isOpen, onClose, initialFocus = 'general' }) {
  const [focusMode, setFocusMode] = useState(initialFocus);

  useEffect(() => {
    setFocusMode(initialFocus);
  }, [initialFocus]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="resume-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="resume-toolbar no-print">
              <div className="resume-focus-group" role="group" aria-label="Tailor resume summary">
                <button
                  type="button"
                  className={focusMode === 'general' ? 'ai-chip is-active' : 'ai-chip'}
                  onClick={() => setFocusMode('general')}
                >
                  Full-Stack
                </button>
                <button
                  type="button"
                  className={focusMode === 'enterprise' ? 'ai-chip is-active' : 'ai-chip'}
                  onClick={() => setFocusMode('enterprise')}
                >
                  Enterprise &amp; Ops
                </button>
                <button
                  type="button"
                  className={focusMode === 'frontend' ? 'ai-chip is-active' : 'ai-chip'}
                  onClick={() => setFocusMode('frontend')}
                >
                  Frontend &amp; 3D
                </button>
              </div>

              <div className="resume-toolbar-actions">
                <button type="button" className="button button-primary resume-print-btn" onClick={handlePrintPdf}>
                  <Printer size={15} aria-hidden="true" /> Save PDF / Print
                </button>
                <a
                  className="button button-secondary resume-mail-btn"
                  href="mailto:saif112340@gmail.com?subject=Full%20CV%20Request"
                >
                  <Mail size={15} aria-hidden="true" /> Request Full CV
                </a>
                <button type="button" className="ai-close-btn" onClick={onClose} aria-label="Close resume view">
                  <X size={18} />
                </button>
              </div>
            </div>

            <article className="resume-sheet" id="printable-resume">
              <header className="resume-sheet-header">
                <div>
                  <h2 id="resume-modal-title">SAIF KHAN</h2>
                  <p className="resume-role-line">Full-stack Developer · Delhi, India</p>
                </div>
                <div className="resume-contact-col">
                  <span>saif112340@gmail.com</span>
                  <span>github.com/saif7007</span>
                  <span>linkedin.com/in/saif-khan-63b0802a6</span>
                </div>
              </header>

              <section className="resume-block">
                <h3>SUMMARY</h3>
                <p>{TAILORED_SUMMARIES[focusMode]}</p>
              </section>

              <section className="resume-block">
                <h3>EXPERIENCE</h3>
                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <strong>Full-stack Developer — RCS Tech LLP</strong>
                    <span>Jan 2026 – Present · Delhi</span>
                  </div>
                  <ul>
                    <li>
                      Architected and developed scalable enterprise web applications for TRAXX and DHL
                      focusing on real-time asset tracking and secure REST APIs.
                    </li>
                    <li>
                      Led end-to-end client operations and development initiatives for RBL Bank,
                      maintaining system stability, rapid bug resolution, and compliant data pipelines.
                    </li>
                  </ul>
                </div>

                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <strong>Full-stack Development Instructor — Aptech Learning &amp; Cyber Zone</strong>
                    <span>Mar 2024 – Jan 2026 · New Delhi</span>
                  </div>
                  <ul>
                    <li>
                      Mentored students across frontend frameworks, backend architecture, and databases
                      through practical project-based engineering curriculums.
                    </li>
                  </ul>
                </div>

                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <strong>IT Expert — Dashamlav</strong>
                    <span>Aug 2022 – Mar 2024 · Noida</span>
                  </div>
                  <ul>
                    <li>
                      Built and maintained custom e-commerce platforms, optimizing performance and
                      supporting critical daily technical operations.
                    </li>
                  </ul>
                </div>
              </section>

              <section className="resume-block">
                <h3>SELECTED SYSTEMS</h3>
                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <strong>Hotel Management Dashboard</strong>
                    <span>React · Node.js · Express · MongoDB</span>
                  </div>
                  <p>
                    Unified booking operations, room availability matrix, staff coordination, and
                    reporting. Repo: github.com/saif7007/Hotel-management
                  </p>
                </div>
                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <strong>TRAXX &amp; DHL Asset Management</strong>
                    <span>Enterprise Workflows · Secure APIs</span>
                  </div>
                  <p>
                    Real-time enterprise asset tracking and logistics pipeline platform built at RCS
                    Tech LLP.
                  </p>
                </div>
              </section>

              <section className="resume-block">
                <h3>TECHNICAL STACK</h3>
                <p className="resume-skills-line">
                  JavaScript (ES6+), React, Next.js, Three.js, Framer Motion, Tailwind CSS, Node.js,
                  Express, REST APIs, MongoDB, SQL, PostgreSQL, Git &amp; GitHub, API Testing, QA.
                </p>
              </section>

              <div className="resume-print-note no-print">
                <Download size={13} aria-hidden="true" />
                <span>Tip: Click &ldquo;Save PDF / Print&rdquo; and choose &ldquo;Save as PDF&rdquo; for a clean 1-page ATS copy.</span>
              </div>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
