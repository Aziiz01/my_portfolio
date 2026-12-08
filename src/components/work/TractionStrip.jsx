import PropTypes from 'prop-types';
import ApproxValue from '../ApproxValue';

// Values longer than this (e.g. "NOV 2026") are set smaller so they stay inside their cell on narrow screens.
const LONG_VALUE_CHARS = 7;

const TractionStrip = ({ metrics, caption }) => {
  const items = metrics.filter(({ value }) => Boolean(value));

  return (
    <div className="flagship__traction">
      <ul
        className="flagship__metrics"
        aria-label="Traction"
        style={{ '--metric-count': items.length }}
      >
        {items.map(({ value, label }) => (
          <li key={label} className="flagship__metric">
            <span
              className={`flagship__metric-value${value.length > LONG_VALUE_CHARS ? ' flagship__metric-value--long' : ''}`}
            >
              <ApproxValue value={value} />
            </span>
            <span className="flagship__metric-label">{label}</span>
          </li>
        ))}
      </ul>
      {caption && <p className="flagship__caption">{caption}</p>}
    </div>
  );
};

TractionStrip.propTypes = {
  metrics: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  caption: PropTypes.string,
};

export default TractionStrip;
