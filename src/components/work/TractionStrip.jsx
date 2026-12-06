import PropTypes from 'prop-types';
import { METRIC_LABELS } from '../../data/aloAloo';
import ApproxValue from '../ApproxValue';

const TractionStrip = ({ metrics, caption }) => {
  const items = METRIC_LABELS.filter(({ key }) => Boolean(metrics[key]));

  return (
    <div className="flagship__traction">
      <ul
        className="flagship__metrics"
        aria-label="Traction"
        style={{ '--metric-count': items.length }}
      >
        {items.map(({ key, label }) => (
          <li key={key} className="flagship__metric">
            <span className="flagship__metric-value">
              <ApproxValue value={metrics[key]} />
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
  metrics: PropTypes.objectOf(PropTypes.string).isRequired,
  caption: PropTypes.string,
};

export default TractionStrip;
