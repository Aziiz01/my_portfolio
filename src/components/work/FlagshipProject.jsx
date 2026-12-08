import { useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, useInView } from 'framer-motion';
import { useAvailableImages } from '../../hooks/useAvailableImages';
import TractionStrip from './TractionStrip';
import PhoneScreens from './PhoneScreens';
import FlagshipVideo from './FlagshipVideo';
import './flagship.css';

const EASE_OUT = [0.22, 1, 0.36, 1];
// Start probing for screenshots a little before the block scrolls into view.
const SCREEN_PROBE_MARGIN = '600px 0px';

// Stable fallback so useAvailableImages does not re-probe on every render.
const NO_SCREENS = [];

const isExternalUrl = (href) => /^https?:\/\//i.test(href);
// Site-relative links (case study pages) open in the same tab.
const isInternalUrl = (href) => href.startsWith('/') && !href.startsWith('//');
const isRenderableLink = (href) => isExternalUrl(href) || isInternalUrl(href);
const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' };

const FlagshipProject = ({ project, number }) => {
  const articleRef = useRef(null);
  const isNearViewport = useInView(articleRef, { once: true, margin: SCREEN_PROBE_MARGIN });
  const screens = useAvailableImages(project.screens ?? NO_SCREENS, isNearViewport);

  const links = project.links.filter(({ href }) => isRenderableLink(href));
  const hasScreens = screens.length > 0;
  const titleId = `${project.id}-title`;
  const hasHighlights = project.highlights.length > 0;
  // A client's internal tool may have no visual at all: the intro is then text only.
  const introVariant = project.video ? ' flagship__intro--video' : project.logo ? '' : ' flagship__intro--text';

  return (
    <motion.article
      ref={articleRef}
      id={project.id}
      className="flagship"
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      <div className="grid-overlay" aria-hidden />
      <div className="flagship__glow" aria-hidden />

      <div className="flagship__inner">
        {/* Top bar: number + status */}
        <div className="flagship__topbar">
          <span className="flagship__index">
            {number}
            <span className="flagship__index-label">Featured case study</span>
          </span>
          <span className="live-badge">
            <span className="availability-dot" aria-hidden />
            {project.status}
          </span>
        </div>

        {/* Identity */}
        <div className={`flagship__intro${introVariant}`}>
          <div className="flagship__identity">
            <h3 id={titleId} className="flagship__name">{project.name}</h3>
            {project.tagline && (
              <p className="flagship__tagline" lang={project.taglineLang}>{project.tagline}</p>
            )}
            <p className="flagship__subline">{project.subline}</p>

            <dl className="flagship__meta">
              <div>
                <dt>role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>period</dt>
                <dd>{project.period}</dd>
              </div>
            </dl>

            {(links.length > 0 || project.note) && (
              <div className="flagship__links">
                {links.map(({ label, href, icon, primary }) => (
                  <a
                    key={label}
                    href={href}
                    {...(isExternalUrl(href) ? externalLinkProps : {})}
                    className={`btn ${primary ? 'btn-primary' : 'btn-outline'}`}
                  >
                    {label}
                    <span className="material-symbols-rounded" aria-hidden>{icon}</span>
                  </a>
                ))}
                {project.note && <span className="flagship__note">{project.note}</span>}
              </div>
            )}
          </div>

          {project.video && (
            <div className="flagship__brand flagship__brand--video">
              <FlagshipVideo video={project.video} />
            </div>
          )}
          {!project.video && project.logo && (
            <div className="flagship__brand" aria-hidden>
              <picture>
                <source srcSet={project.logo.webp} type="image/webp" />
                <img
                  src={project.logo.src}
                  width={project.logo.width}
                  height={project.logo.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          )}
        </div>

        <TractionStrip metrics={project.metrics} caption={project.metricsCaption} />

        {/* Case study body */}
        <div className={`flagship__body${hasScreens ? ' flagship__body--with-screens' : ''}`}>
          <div>
            <p className="flagship__summary">{project.summary}</p>

            {hasHighlights && (
              <>
                <h4 className="flagship__label">Highlights</h4>
                <ul className="flagship__highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </>
            )}

            <h4 className="flagship__label">Stack</h4>
            <div className="flagship__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tech-tag">{tag}</span>
              ))}
            </div>
          </div>

          {hasScreens && <PhoneScreens screens={screens} />}
        </div>
      </div>
    </motion.article>
  );
};

FlagshipProject.propTypes = {
  number: PropTypes.string.isRequired,
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    tagline: PropTypes.string,
    taglineLang: PropTypes.string,
    subline: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    period: PropTypes.string.isRequired,
    // At most one visual per block: a silent product loop, or else the logo; neither for a text-only block.
    video: PropTypes.shape({
      src: PropTypes.string.isRequired,
      poster: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
      alt: PropTypes.string.isRequired,
    }),
    logo: PropTypes.shape({
      src: PropTypes.string.isRequired,
      webp: PropTypes.string,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
    }),
    links: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        href: PropTypes.string.isRequired,
        icon: PropTypes.string.isRequired,
        primary: PropTypes.bool,
      })
    ).isRequired,
    note: PropTypes.string,
    summary: PropTypes.string.isRequired,
    metrics: PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
      })
    ).isRequired,
    metricsCaption: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    screens: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string.isRequired,
        alt: PropTypes.string.isRequired,
      })
    ),
  }).isRequired,
};

export default FlagshipProject;
