import PropTypes from 'prop-types';
import { useReducedMotion } from 'framer-motion';

// React sets `muted` as a property only, and some browsers (iOS Safari) check the attribute
// before allowing autoplay, so set both on mount.
const forceMuted = (video) => {
  if (!video) return;
  video.defaultMuted = true;
  video.muted = true;
};

/** Silent product loop for the featured block's visual slot; poster only under reduced motion. */
const FlagshipVideo = ({ video }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <img
        src={video.poster}
        width={video.width}
        height={video.height}
        alt={video.alt}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={forceMuted}
      width={video.width}
      height={video.height}
      poster={video.poster}
      aria-label={video.alt}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
};

FlagshipVideo.propTypes = {
  video: PropTypes.shape({
    src: PropTypes.string.isRequired,
    poster: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
    alt: PropTypes.string.isRequired,
  }).isRequired,
};

export default FlagshipVideo;
