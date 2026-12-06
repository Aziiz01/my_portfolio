/**
 * Slim fixed header for project pages. Links go back to the home page sections
 * (absolute "/#..." paths, since these pages live outside the single-page home).
 */
const CaseStudyHeader = () => (
  <header className="cs-header">
    <div className="container cs-header__inner">
      <a href="/" className="cs-header__logo" aria-label="Home">
        <span className="cs-header__wordmark">AZIZ</span>
        <span className="cs-header__tld">.dev</span>
      </a>

      <nav className="cs-header__nav" aria-label="Case study navigation">
        <a href="/#work" className="cs-header__back">
          <span className="material-symbols-rounded" aria-hidden>arrow_back</span>
          Projects
        </a>
        <a href="/#contact" className="btn btn-primary cs-header__cta">
          Contact
        </a>
      </nav>
    </div>
  </header>
);

export default CaseStudyHeader;
