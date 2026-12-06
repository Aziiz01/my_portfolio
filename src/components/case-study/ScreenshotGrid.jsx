import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Responsive screenshot grid. Order matters for the desktop layout (see case-study.css):
 * 1st = wide strip, 2nd = wide capture, 3rd = side panel.
 * On small screens wide captures keep a legible width and pan horizontally; tapping opens full size.
 */
const ScreenshotGrid = ({ screenshots }) => (
  <>
    <p className="cs-shots__hint" aria-hidden>
      Swipe wide screenshots to read · tap any to open full size
    </p>
    <div className="cs-shots">
      {screenshots.map((shot, i) => (
        <motion.figure
          key={shot.src}
          className="cs-shot"
          style={shot.mobileMinWidth ? { '--shot-min': `${shot.mobileMinWidth}px` } : undefined}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: i * 0.05, ease: EASE_OUT }}
        >
          <a href={shot.src} target="_blank" rel="noopener noreferrer" className="cs-shot__link">
            <span className="cs-shot__viewport">
              <img
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="sr-only">(opens full size in a new tab)</span>
          </a>
          <figcaption className="cs-shot__caption">{shot.caption}</figcaption>
        </motion.figure>
      ))}
    </div>
  </>
);

ScreenshotGrid.propTypes = {
  screenshots: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
      alt: PropTypes.string.isRequired,
      caption: PropTypes.string.isRequired,
      mobileMinWidth: PropTypes.number,
    })
  ).isRequired,
};

export default ScreenshotGrid;
