import { useState } from 'react';
import { Braces, Database, Layers3, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const skillGroups = [
  {
    id: 'languages',
    icon: Braces,
    label: 'Languages',
    description: 'Clean, predictable syntax across client logic and data queries.',
    skills: [
      { name: 'JavaScript (ES6+)', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'SQL', logo: 'https://cdn.simpleicons.org/mysql/4479A1' },
      { name: 'HTML5', logo: 'https://cdn.simpleicons.org/html5/E34F26' },
      { name: 'CSS3', logo: 'https://cdn.simpleicons.org/css/1572B6' },
    ],
  },
  {
    id: 'frontend',
    icon: Layers3,
    label: 'Frontend & 3D',
    description: 'Component systems, smooth telemetry motion, and spatial WebGL.',
    skills: [
      { name: 'React', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'Next.js', logo: 'https://cdn.simpleicons.org/nextdotjs/94A3B8' },
      { name: 'Tailwind CSS', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
      { name: 'Framer Motion', logo: 'https://cdn.simpleicons.org/framer/94A3B8' },
      { name: 'Three.js', logo: 'https://cdn.simpleicons.org/threedotjs/94A3B8' },
    ],
  },
  {
    id: 'backend',
    icon: Database,
    label: 'Backend & Data',
    description: 'APIs and persistence layers shaped around real-world throughput.',
    skills: [
      { name: 'Node.js', logo: 'https://cdn.simpleicons.org/nodedotjs/339933' },
      { name: 'Express', logo: 'https://cdn.simpleicons.org/express/94A3B8' },
      { name: 'REST APIs', logo: 'https://cdn.simpleicons.org/json/94A3B8' },
      { name: 'MongoDB', logo: 'https://cdn.simpleicons.org/mongodb/47A248' },
      { name: 'PostgreSQL', logo: 'https://cdn.simpleicons.org/postgresql/4169E1' },
    ],
  },
  {
    id: 'delivery',
    icon: Wrench,
    label: 'Delivery & QA',
    description: 'The practical tooling that keeps releases calm and verifiable.',
    skills: [
      { name: 'Git & GitHub', logo: 'https://cdn.simpleicons.org/github/94A3B8' },
      { name: 'API Testing', logo: 'https://cdn.simpleicons.org/postman/FF6C37' },
      { name: 'UI QA', logo: 'https://cdn.simpleicons.org/testinglibrary/E33332' },
      { name: 'Workflow Design', logo: 'https://cdn.simpleicons.org/figma/F24E1E' },
      { name: 'Docker / Architecture', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
    ],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section className="section-frame skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-heading-row skills-header-flex">
        <div>
          <div className="section-kicker">
            <span>04</span> // Neural Tech Matrix
          </div>
          <h2 id="skills-title">
            Tools are only useful<br />
            when the system fits.
          </h2>
        </div>

        <div className="stack-filter-bar" role="group" aria-label="Filter technology stack">
          <button
            type="button"
            className={selectedGroup === 'all' ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
            onClick={() => setSelectedGroup('all')}
          >
            All Layers
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              className={selectedGroup === group.id ? 'stack-filter-btn is-active' : 'stack-filter-btn'}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>

      <div className={selectedGroup === 'all' ? 'skills-grid' : 'skills-grid is-single'}>
        {visibleGroups.map(({ id, icon: Icon, label, description, skills }, index) => (
          <motion.article
            className={`bento-card ${selectedGroup === 'all' && (index === 0 || index === 3) ? 'skill-card-wide' : ''}`}
            key={id}
            layout
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, delay: index * 0.05 }}
          >
            <div className="skill-icon">
              <Icon size={24} aria-hidden="true" />
            </div>
            <h3>{label}</h3>
            <p>{description}</p>
            <ul className="tool-list">
              {skills.map((skill) => (
                <li key={skill.name}>
                  {skill.logo && <img src={skill.logo} alt="" className="tool-logo" aria-hidden="true" />}
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
