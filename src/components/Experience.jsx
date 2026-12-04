import { useEffect, useState } from 'react';
import { Briefcase, GitBranch, GraduationCap, Radio, Server, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import rcsLogo from '../assets/logos/rcs.jpg';
import dhlLogo from '../assets/logos/DHL.webp';
import rblLogo from '../assets/logos/RBL.png';
import aptechLogo from '../assets/logos/Aptech.webp';
import dashamlavLogo from '../assets/logos/dashamlav.jpg';

const experiences = [
  {
    id: 'rcs',
    period: 'JAN 2026 - PRESENT',
    status: 'ACTIVE MISSION',
    role: 'Full-stack Developer',
    company: 'RCS Tech LLP',
    location: 'Delhi, India',
    type: 'ENTERPRISE SOFTWARE',
    icon: Briefcase,
    companyLogo: rcsLogo,
    highlights: ['TRAXX & DHL Logistics', 'RBL Bank Ops', 'Secure REST APIs'],
    contributions: [
      {
        title: 'TRAXX & DHL – Enterprise Asset Management',
        description:
          'Architected scalable enterprise web applications for TRAXX and DHL focusing on real-time global asset tracking and secure backend APIs.',
        tech: ['Node.js', 'React', 'REST APIs', 'Data Security'],
        logos: [dhlLogo, rcsLogo],
      },
      {
        title: 'RBL Bank – Client Operations & Development',
        description:
          'Led end-to-end development and technical operations (OPS) for RBL Bank, ensuring system stability, rapid bug resolution, and compliant data pipelines.',
        tech: ['Full-stack Dev', 'DevOps/OPS', 'Compliance'],
        logos: [rblLogo],
      },
    ],
  },
  {
    id: 'aptech',
    period: 'MARCH 2024 - JAN 2026',
    status: 'COMPLETED',
    role: 'Full-stack Development Instructor',
    company: 'Aptech Learning & Cyber Zone',
    location: 'New Delhi, India',
    type: 'TECHNICAL EDUCATION',
    icon: GraduationCap,
    companyLogo: aptechLogo,
    highlights: ['Full-Stack Mentorship', 'Project Curriculums', 'Industry Readiness'],
    contributions: [
      {
        title: 'Mentorship & Training',
        description:
          'Mentored developers across frontend frameworks, backend service architecture, and database modeling.',
        tech: ['React', 'Node.js', 'Databases'],
      },
      {
        title: 'Curriculum Design',
        description:
          'Built hands-on, project-based engineering tracks bridging classroom theory with production software practices.',
        tech: ['Architecture', 'Code Reviews', 'Project Delivery'],
      },
    ],
  },
  {
    id: 'dashamlav',
    period: 'AUG 2022 - MARCH 2024',
    status: 'COMPLETED',
    role: 'IT Expert',
    company: 'Dashamlav',
    location: 'Noida, India',
    type: 'E-COMMERCE SOLUTIONS',
    icon: Server,
    companyLogo: dashamlavLogo,
    highlights: ['Custom E-Commerce', 'System Uptime', 'Performance Tuning'],
    contributions: [
      {
        title: 'Platform Development',
        description:
          'Developed and maintained custom e-commerce business solutions, optimizing storefront speed and user journeys.',
        tech: ['Web Platforms', 'UX Optimization'],
      },
      {
        title: 'Technical Operations',
        description:
          'Owned live production troubleshooting and uptime reliability for critical daily commerce workflows.',
        tech: ['Troubleshooting', 'Uptime Ops'],
      },
    ],
  },
];

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState('rcs');
  const [ghPulse, setGhPulse] = useState({ repos: null, status: 'saif7007' });
  const activeExp = experiences.find((item) => item.id === selectedId) || experiences[0];
  const ActiveRoleIcon = activeExp.icon;

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/saif7007', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGhPulse({ repos: data.public_repos, status: 'LIVE SYNC' });
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section className="section-frame experience-section" id="experience" aria-labelledby="experience-title">
      <div className="experience-intro">
        <div className="section-kicker">
          <span>05</span> // Mission Log
        </div>
        <h2 id="experience-title">
          Building for the reality<br />
          behind the requirement.
        </h2>
        <p className="experience-subtitle">
          Select a mission chapter to inspect client deliverables and production systems.
        </p>

        <div className="mission-selector" role="tablist" aria-label="Career chapters">
          {experiences.map((exp) => {
            const Icon = exp.icon;
            const isSelected = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={isSelected ? 'mission-tab is-active' : 'mission-tab'}
                onClick={() => setSelectedId(exp.id)}
              >
                <span className="mission-tab-icon">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="mission-tab-copy">
                  <span className="mission-tab-period">{exp.period}</span>
                  <strong>{exp.company}</strong>
                  <span className="mission-tab-role">{exp.role}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="verified-pulse-card">
          <div className="verified-pulse-row">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>Production Delivery: TRAXX · DHL · RBL Bank</span>
          </div>
          <a
            href="https://github.com/saif7007"
            target="_blank"
            rel="noreferrer"
            className="verified-gh-link"
          >
            <GitBranch size={13} aria-hidden="true" />
            <span>
              GitHub @saif7007
              {ghPulse.repos !== null ? ` · ${ghPulse.repos} Public Repos` : ''}
            </span>
          </a>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeExp.id}
          className="experience-list bento-card mission-stage"
          role="tabpanel"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.28 }}
        >
          <div className="experience-role mission-header">
            {activeExp.companyLogo && (
              <div className="company-logo-frame">
                <img src={activeExp.companyLogo} alt={`${activeExp.company} logo`} />
              </div>
            )}
            <div className="mission-header-meta">
              <div className="mission-status-row">
                <span className="mission-period">
                  {activeExp.period} · {activeExp.type}
                </span>
                <span className={activeExp.id === 'rcs' ? 'mission-badge is-live' : 'mission-badge'}>
                  <Radio size={11} aria-hidden="true" /> {activeExp.status}
                </span>
              </div>
              <h3>
                <ActiveRoleIcon size={20} aria-hidden="true" /> {activeExp.role}
              </h3>
              <h4>{activeExp.company}</h4>
              <p className="mission-location">{activeExp.location}</p>
            </div>
          </div>

          <div className="mission-highlights">
            {activeExp.highlights.map((item) => (
              <span className="mission-highlight-pill" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="mission-contributions">
            {activeExp.contributions.map((contribution, index) => (
              <div className="experience-item" key={contribution.title}>
                <div className="timeline" aria-hidden="true">
                  <div className="timeline-dot" />
                  {index !== activeExp.contributions.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="contribution-body">
                  <div className="contribution-top">
                    <h4>{contribution.title}</h4>
                    {contribution.logos && (
                      <div className="client-logos-row">
                        {contribution.logos.map((logo) => (
                          <div className="client-logo-frame" key={logo}>
                            <img src={logo} alt="Client logo" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <p>{contribution.description}</p>
                  {contribution.tech && (
                    <div className="contribution-tech-row">
                      {contribution.tech.map((techItem) => (
                        <span className="tech-chip" key={techItem}>
                          {techItem}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
