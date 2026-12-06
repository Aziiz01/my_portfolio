import PropTypes from 'prop-types';

const PhoneScreens = ({ screens }) => (
  <div className="flagship__screens">
    {screens.map((screen, i) => (
      <figure
        key={screen.src}
        className={`phone-frame${i % 2 === 1 ? ' phone-frame--raised' : ''}`}
      >
        <span className="phone-frame__notch" aria-hidden />
        <img
          className="phone-frame__screen"
          src={screen.src}
          alt={screen.alt}
          loading="lazy"
          decoding="async"
        />
      </figure>
    ))}
  </div>
);

PhoneScreens.propTypes = {
  screens: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default PhoneScreens;
