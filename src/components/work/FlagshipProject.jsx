import { useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, useInView } from 'framer-motion';
import { useAvailableImages } from '../../hooks/useAvailableImages';
import TractionStrip from './TractionStrip';
import PhoneScreens from './PhoneScreens';
import './flagship.css';

const EASE_OUT = [0.22, 1, 0.36, 1];
// Start probing for screenshots a little before the block scrolls into view.
const SCREEN_PROBE_MARGIN = '600px 0px';

const isExternalUrl = (href) => /^https?:\/\//i.test(href);

const FlagshipProject = ({ project, number }) => {
  const articleRef = useRef(null);
  const isNearViewport = useInView(articleRef, { once: true, margin: SCREEN_PROBE_MARGIN });
  const screens = useAvailableImages(project.screens, isNearViewport);

  const links = project.links.filter(({ href }) => isExternalUrl(href));
  const hasScreens = screens.length > 0;
  const titleId = `${project.id}-title`;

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
        <div className="flagship__intro">
          <div className="flagship__identity">
            <h3 id={titleId} className="flagship__name">{project.name}</h3>
            <p className="flagship__tagline" lang={project.taglineLang}>{project.tagline}</p>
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

            {links.length > 0 && (
              <div className="flagship__links">
                {links.map(({ label, href, icon, primary }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${primary ? 'btn-primary' : 'btn-outline'}`}
                  >
                    {label}
                    <span className="material-symbols-rounded" aria-hidden>{icon}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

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
        </div>

        <TractionStrip metrics={project.metrics} caption={project.metricsCaption} />

        {/* Case study body */}
        <div className={`flagship__body${hasScreens ? ' flagship__body--with-screens' : ''}`}>
          <div>
            <p className="flagship__summary">{project.summary}</p>

            <h4 className="flagship__label">Highlights</h4>
            <ul className="flagship__highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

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
    tagline: PropTypes.string.isRequired,
    taglineLang: PropTypes.string,
    subline: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    period: PropTypes.string.isRequired,
    logo: PropTypes.shape({
      src: PropTypes.string.isRequired,
      webp: PropTypes.string,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
    }).isRequired,
    links: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        href: PropTypes.string.isRequired,
        icon: PropTypes.string.isRequired,
        primary: PropTypes.bool,
      })
    ).isRequired,
    summary: PropTypes.string.isRequired,
    metrics: PropTypes.objectOf(PropTypes.string).isRequired,
    metricsCaption: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    screens: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string.isRequired,
        alt: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
};

export default FlagshipProject;
