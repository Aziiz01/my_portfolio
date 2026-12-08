import { motion } from 'framer-motion';
import { workProjects } from '../data/workProjects';
import { aloAloo } from '../data/aloAloo';
import { realtimeAssistantFeatured } from '../data/realtimeAssistantFeatured';
import { gsDepot } from '../data/gsDepot';
import FlagshipProject from './work/FlagshipProject';
import './work/earlier-work.css';

// Featured case studies, in display order; numbered 01, 02, …
const FEATURED_PROJECTS = [realtimeAssistantFeatured, aloAloo, gsDepot];
const formatProjectNumber = (n) => String(n).padStart(2, '0');

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const Work = () => {
  return (
    <section id="work" className="section">
      <div className="container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <span className="section-label">Projects</span>
          <h2 className="headline-2" style={{ marginTop: '8px', marginBottom: '12px' }}>
            Selected work
          </h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--text-muted)', maxWidth: '52ch', lineHeight: 1.7 }}>
            Products I built end to end that are live today, then earlier work.
          </p>
        </motion.div>

        {/* Featured case studies */}
        <div className="featured-list">
          {FEATURED_PROJECTS.map((project, index) => (
            <FlagshipProject
              key={project.id}
              project={project}
              number={formatProjectNumber(index + 1)}
            />
          ))}
        </div>

        {/* Earlier work: compact list */}
        <h3 id="earlier-work" className="earlier-work__label">
          {'// earlier work'}
        </h3>

        <motion.ul
          className="earlier-work"
          aria-labelledby="earlier-work"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {workProjects.map((project) => (
            <motion.li key={project.title} variants={rowVariants} className="earlier-work__row">
              <span className="earlier-work__name">{project.title}</span>
              <span className="earlier-work__summary">{project.summary}</span>
              <a
                href={project.projectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="earlier-work__link"
                aria-label={`${project.title}: ${project.linkLabel} (opens in a new tab)`}
              >
                {project.linkLabel}
                <span className="material-symbols-rounded" aria-hidden>arrow_outward</span>
              </a>
            </motion.li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
};

export default Work;
