import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];
const STEP_STAGGER_S = 0.1;

const formatStep = (n) => String(n).padStart(2, '0');

const nodeShape = PropTypes.shape({
  title: PropTypes.string.isRequired,
  detail: PropTypes.string,
  highlight: PropTypes.bool,
});

/**
 * Architecture diagram built from HTML/CSS (no images): a left-to-right pipeline
 * (stacked top-to-bottom on small screens) plus a row of platform services.
 */
const ArchitectureDiagram = ({ pipeline, platform }) => (
  <div className="arch">
    <div className="grid-overlay" aria-hidden />

    <div className="arch__body">
      <p className="arch__group">Live answer pipeline</p>
      <ol className="arch__flow" aria-label="Live answer pipeline, in order">
        {pipeline.map((node, i) => (
          <motion.li
            key={node.title}
            className="arch__step"
            style={{ '--step': i }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * STEP_STAGGER_S, ease: EASE_OUT }}
          >
            <div className={`arch__node${node.highlight ? ' arch__node--accent' : ''}`}>
              <span className="arch__index">{formatStep(i + 1)}</span>
              <span className="arch__title">{node.title}</span>
              {node.detail && <span className="arch__detail">{node.detail}</span>}
            </div>
            {i < pipeline.length - 1 && <span className="arch__link" aria-hidden />}
          </motion.li>
        ))}
      </ol>

      <div className="arch__bridge" aria-hidden />

      <p className="arch__group">Platform</p>
      <ul className="arch__platform" aria-label="Platform services">
        {platform.map((node, i) => (
          <motion.li
            key={node.title}
            className="arch__service"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * STEP_STAGGER_S, ease: EASE_OUT }}
          >
            <span className="arch__title">{node.title}</span>
            {node.detail && <span className="arch__detail">{node.detail}</span>}
          </motion.li>
        ))}
      </ul>
    </div>
  </div>
);

ArchitectureDiagram.propTypes = {
  pipeline: PropTypes.arrayOf(nodeShape).isRequired,
  platform: PropTypes.arrayOf(nodeShape).isRequired,
};

export default ArchitectureDiagram;
