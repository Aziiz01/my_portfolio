import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/** Numbered section: small index label + h2, then the section content. */
const CaseStudySection = ({ id, index, title, children }) => (
  <section id={id} className="section cs-section" aria-labelledby={`${id}-title`}>
    <div className="container">
      <motion.header
        className="cs-section__head"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">{index}</span>
        <h2 id={`${id}-title`} className="headline-2">{title}</h2>
      </motion.header>
      {children}
    </div>
  </section>
);

CaseStudySection.propTypes = {
  id: PropTypes.string.isRequired,
  index: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default CaseStudySection;
