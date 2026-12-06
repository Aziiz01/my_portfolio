import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const CaseStudyHero = ({ title, summary, tags, sourceNote, demo }) => (
  <section className="cs-hero">
    <div className="grid-overlay" aria-hidden />
    <div className="cs-hero__glow" aria-hidden />

    <div className="container cs-hero__inner">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.div variants={item}>
          <span className="section-label">Case study</span>
        </motion.div>

        <motion.h1 variants={item} className="cs-title">{title}</motion.h1>
        <motion.p variants={item} className="cs-summary">{summary}</motion.p>

        <motion.div variants={item} className="cs-hero__meta">
          <ul className="cs-hero__tags" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag} className="tech-tag">{tag}</li>
            ))}
          </ul>
          <span className="cs-note">{sourceNote}</span>
        </motion.div>

        <motion.figure variants={item} className="cs-demo">
          <div className="cs-demo__frame">
            <img
              src={demo.src}
              width={demo.width}
              height={demo.height}
              alt={demo.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="cs-demo__caption">{demo.caption}</figcaption>
        </motion.figure>
      </motion.div>
    </div>
  </section>
);

CaseStudyHero.propTypes = {
  title: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  sourceNote: PropTypes.string.isRequired,
  demo: PropTypes.shape({
    src: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
    alt: PropTypes.string.isRequired,
    caption: PropTypes.string.isRequired,
  }).isRequired,
};

export default CaseStudyHero;
