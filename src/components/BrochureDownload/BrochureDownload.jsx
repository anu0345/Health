import "./BrochureDownload.css";

export default function BrochureDownload() {
  return (
    <section className="brochure-section">
      <div className="brochure-bg">
        <div className="brochure-orb brochure-orb-1" />
        <div className="brochure-orb brochure-orb-2" />
        <div className="brochure-orb brochure-orb-3" />
      </div>
      <div className="brochure-grid-lines" />

      <div className="container">
        <div className="brochure-inner">
          <div className="brochure-text">
            <span className="brochure-badge">
              <i className="fas fa-file-pdf" /> Free Resource
            </span>
            <h2 className="brochure-title">
              Download Our <em>Complete</em> Healthcare Brochure
            </h2>
            <p className="brochure-desc">
              Get detailed information about all our services, plans, and
              healthcare programs in one comprehensive PDF.
            </p>
            <div className="brochure-highlights">
              <div className="brochure-highlight">
                <i className="fas fa-check" /> Service Details
              </div>
              <div className="brochure-highlight">
                <i className="fas fa-check" /> Pricing Plans
              </div>
              <div className="brochure-highlight">
                <i className="fas fa-check" /> Contact Info
              </div>
            </div>
            <a href="#" className="btn brochure-btn">
              <i className="fas fa-download" /> Download Brochure
              <span className="brochure-btn-pill">PDF</span>
            </a>
          </div>

          <div className="brochure-visual">
            <div className="brochure-card-stack">
              <div className="brochure-card bcard-3">
                <div className="bcard-stripe" />
              </div>
              <div className="brochure-card bcard-2">
                <div className="bcard-stripe" />
              </div>
              <div className="brochure-card bcard-1">
                <div className="bcard-stripe" />
                <div className="bcard-header">
                  <div className="bcard-logo-circle">
                    <i className="fas fa-heart-pulse" />
                  </div>
                  <div>
                    <div className="bcard-name">SAFHE</div>
                    <div className="bcard-sub">Healthcare Brochure</div>
                  </div>
                </div>
                <div className="bcard-body">
                  <div className="bcard-line bcard-line-full" />
                  <div className="bcard-line bcard-line-3q" />
                  <div className="bcard-line bcard-line-half" />
                  <div className="bcard-services-row">
                    <span className="bcard-tag">Home Care</span>
                    <span className="bcard-tag">Elderly Care</span>
                    <span className="bcard-tag">Diagnostics</span>
                  </div>
                </div>
                <div className="bcard-footer-bar">
                  <i className="fas fa-download" /> Download PDF
                </div>
              </div>
            </div>
            <div className="brochure-float bf-1">
              <i className="fas fa-star" /> 500+ Happy Families
            </div>
            <div className="brochure-float bf-2">
              <i className="fas fa-shield-alt" /> Trusted Care
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}