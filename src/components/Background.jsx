import { ArrowUpRight, BookOpenCheck, GraduationCap, MessageSquareQuote } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Background() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section-frame" id="background" aria-labelledby="background-title" style={{ paddingTop: '8rem' }}>
      <div className="section-kicker"><span>05</span> // Background & beyond</div>
      
      <div style={{ maxWidth: '700px', marginBottom: '4rem' }}>
        <h2 id="background-title" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '1.5rem' }}>
          Good software should<br />feel <em>invisible.</em>
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          I focus on removing friction. Before writing code, I study the actual workflow—where information gets stuck and what a good outcome looks like—to deliver a calmer, more productive experience.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        
        <motion.article 
          className="bento-card" 
          style={{ display: 'flex', flexDirection: 'column', padding: '2rem', marginTop: '0' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4 }}
        >
          <div className="skill-icon" style={{ width: '48px', height: '48px', fontSize: '1.2rem', marginBottom: '1.5rem' }}><BookOpenCheck size={24} /></div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Workflow-first approach</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            I don't just build components. I map out the real-world tasks people are trying to accomplish and engineer the interface around those exact needs.
          </p>
        </motion.article>

        <motion.article 
          className="bento-card" 
          style={{ display: 'flex', flexDirection: 'column', padding: '2rem', marginTop: '0' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.1 }}
        >
          <div className="skill-icon" style={{ width: '48px', height: '48px', fontSize: '1.2rem', marginBottom: '1.5rem' }}><GraduationCap size={24} /></div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Verifiable experience</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            While this portfolio highlights practical project work and engineering delivery, full academic credentials and certifications are available upon request.
          </p>
        </motion.article>

        <motion.article 
          className="bento-card" 
          style={{ display: 'flex', flexDirection: 'column', padding: '2rem', marginTop: '0' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.2 }}
        >
          <div className="skill-icon" style={{ width: '48px', height: '48px', fontSize: '1.2rem', marginBottom: '1.5rem' }}><MessageSquareQuote size={24} /></div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Let's build together</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1 }}>
            The best way to understand my contribution is to start with the problem your team is facing.
          </p>
          <a href="mailto:saif112340@gmail.com?subject=Portfolio%20conversation" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', marginTop: '2rem' }}>
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </motion.article>

      </div>
    </section>
  );
}
