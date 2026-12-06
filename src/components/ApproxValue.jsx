import PropTypes from 'prop-types';

const APPROX_PREFIX = '~';

const approxStyle = {
  fontFamily: 'var(--font-mono)',
  fontWeight: 500,
  fontSize: '0.8em',
  marginRight: '0.05em',
  opacity: 0.85,
};

/**
 * Renders a stat value, setting a leading "~" in the mono face: Syne draws "~" like a raised dot,
 * which would read as "·25" instead of "~25".
 */
const ApproxValue = ({ value }) => {
  if (!value.startsWith(APPROX_PREFIX)) return value;
  return (
    <>
      <span style={approxStyle}>{APPROX_PREFIX}</span>
      {value.slice(APPROX_PREFIX.length)}
    </>
  );
};

ApproxValue.propTypes = {
  value: PropTypes.string.isRequired,
};

export default ApproxValue;
