import PropTypes from 'prop-types';
import { ReactLenis } from 'lenis/react';
import { motion } from 'framer-motion';
import ApproxValue from '../ApproxValue';
import CaseStudyHeader from './CaseStudyHeader';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import ArchitectureDiagram from './ArchitectureDiagram';
import ScreenshotGrid from './ScreenshotGrid';
import './case-study.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

const formatNumber = (n) => String(n).padStart(2, '0');

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.55, delay, ease: EASE_OUT },
});

const CaseStudyPage = ({ study }) => (
  <ReactLenis root>
    <CaseStudyHeader />

    <main>
      <CaseStudyHero
        title={study.title}
        summary={study.summary}
        tags={study.tags}
        sourceNote={study.sourceNote}
        demo={study.demo}
      />

      <CaseStudySection id="problem" index="01" title="Problem">
        <motion.p className="cs-lead" {...fadeUp()}>{study.problem}</motion.p>
      </CaseStudySection>

      <CaseStudySection id="results" index="02" title="Results">
        <ul className="cs-results" aria-label="Results">
          {study.results.map(({ value, label }, i) => (
            <motion.li key={label} className="cs-result" {...fadeUp(i * 0.08)}>
              <span className="cs-result__value"><ApproxValue value={value} /></span>
              <span className="cs-result__label">{label}</span>
            </motion.li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection id="architecture" index="03" title="Architecture">
        <ArchitectureDiagram
          pipeline={study.architecture.pipeline}
          platform={study.architecture.platform}
        />
      </CaseStudySection>

      <CaseStudySection id="hard-problems" index="04" title="Hard problems solved">
        <ol className="cs-problems">
          {study.hardProblems.map((text, i) => (
            <motion.li key={text} className="cs-problem" {...fadeUp(i * 0.06)}>
              <span className="cs-problem__index">{formatNumber(i + 1)}</span>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </CaseStudySection>

      <CaseStudySection id="screenshots" index="05" title="Screenshots">
        <ScreenshotGrid screenshots={study.screenshots} />
      </CaseStudySection>

      <CaseStudySection id="role" index="06" title="My role">
        <motion.div className="cs-role" {...fadeUp()}>
          <p className="cs-role__title">{study.role.title}</p>
          <ul className="cs-role__scope" aria-label="Scope">
            {study.role.scope.map((item) => (
              <li key={item} className="cs-chip">{item}</li>
            ))}
          </ul>
        </motion.div>
      </CaseStudySection>

      <section className="cs-cta-wrap" aria-labelledby="cs-cta-title">
        <div className="container">
          <motion.div className="cs-cta" {...fadeUp()}>
            <h2 id="cs-cta-title" className="cs-cta__title">{study.cta.title}</h2>
            <a href={study.cta.href} className="btn btn-primary cs-cta__btn">
              {study.cta.label}
              <span className="material-symbols-rounded" aria-hidden>chevron_right</span>
            </a>
          </motion.div>
        </div>
      </section>
    </main>

    <footer className="cs-footer">
      <div className="container cs-footer__inner">
        <a href="/#work" className="cs-footer__back">
          <span className="material-symbols-rounded" aria-hidden>arrow_back</span>
          Back to portfolio
        </a>
        <p className="cs-footer__copy">&copy; 2026 Mohamed Aziz Nacib</p>
      </div>
    </footer>
  </ReactLenis>
);

CaseStudyPage.propTypes = {
  study: PropTypes.shape({
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    sourceNote: PropTypes.string.isRequired,
    demo: PropTypes.object.isRequired,
    problem: PropTypes.string.isRequired,
    results: PropTypes.arrayOf(
      PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.string.isRequired })
    ).isRequired,
    architecture: PropTypes.shape({
      pipeline: PropTypes.array.isRequired,
      platform: PropTypes.array.isRequired,
    }).isRequired,
    hardProblems: PropTypes.arrayOf(PropTypes.string).isRequired,
    screenshots: PropTypes.array.isRequired,
    role: PropTypes.shape({
      title: PropTypes.string.isRequired,
      scope: PropTypes.arrayOf(PropTypes.string).isRequired,
    }).isRequired,
    cta: PropTypes.shape({
      title: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default CaseStudyPage;
