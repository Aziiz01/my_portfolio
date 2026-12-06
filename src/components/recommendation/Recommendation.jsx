import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import './recommendation.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

const Recommendation = ({ recommendation }) => {
  const { quote, author, authorRole, context, link, linkLabel, screenshot } = recommendation;

  return (
    <motion.div
      className="recommendation"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: EASE_OUT }}
    >
      {/* Screenshot: framed card, opens full size in a new tab */}
      <div>
        <a
          href={screenshot.src}
          target="_blank"
          rel="noopener noreferrer"
          className="recommendation__shot"
        >
          <span className="recommendation__chrome" aria-hidden>
            <span className="recommendation__chrome-dot" style={{ background: '#ff5f56' }} />
            <span className="recommendation__chrome-dot" style={{ background: '#ffbd2e' }} />
            <span className="recommendation__chrome-dot" style={{ background: '#27c93f' }} />
            <span className="recommendation__chrome-label">linkedin · recommendation</span>
            <span className="material-symbols-rounded recommendation__chrome-icon">open_in_full</span>
          </span>
          <span className="recommendation__viewport">
            <img
              src={screenshot.src}
              width={screenshot.width}
              height={screenshot.height}
              alt={screenshot.alt}
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="sr-only">(opens full size in a new tab)</span>
        </a>
        <p className="recommendation__hint" aria-hidden>
          Swipe to read · tap to open full size
        </p>
      </div>

      {/* Pull quote + attribution */}
      <div className="recommendation__body">
        <span className="recommendation__mark" aria-hidden>&ldquo;</span>
        <figure className="recommendation__figure">
          <blockquote cite={link} className="recommendation__quote">
            <p>{quote}</p>
          </blockquote>
          <figcaption className="recommendation__author">
            <span className="recommendation__author-name">{author}</span>
            <span className="recommendation__author-role">{authorRole}</span>
            <span className="recommendation__author-context">{context}</span>
          </figcaption>
        </figure>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="recommendation__link"
        >
          {linkLabel}
          <span className="material-symbols-rounded" aria-hidden>arrow_outward</span>
        </a>
      </div>
    </motion.div>
  );
};

Recommendation.propTypes = {
  recommendation: PropTypes.shape({
    quote: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    authorRole: PropTypes.string.isRequired,
    context: PropTypes.string,
    link: PropTypes.string.isRequired,
    linkLabel: PropTypes.string.isRequired,
    screenshot: PropTypes.shape({
      src: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
      alt: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default Recommendation;
