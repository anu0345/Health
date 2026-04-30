import { LOGO } from "../../data/siteData";
import "./About.css";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual scroll-reveal">
            <div className="about-img-frame">
              <img src={LOGO} alt="SAFHE Foundation" className="about-img" />
            </div>
            <div className="about-badge">
              <i className="fas fa-award" />
              <div>
                <strong>Est. 2018</strong>
                <span>Serving with integrity</span>
              </div>
            </div>
            <div className="about-bg-circle" />
          </div>

          <div className="about-content scroll-reveal">
            <p className="section-eyebrow">Who We Are</p>
            <h2 className="section-title">
              A Foundation Built on <em>Trust &amp; Service</em>
            </h2>
            <p className="about-lead">
              SAFHE — Shree Akshai Healthcare Foundation — is a non-profit
              organization committed to bridging the healthcare gap across
              underserved communities in India.
            </p>
            <p className="about-body">
              Founded with a vision of universal health access, we operate free
              medical camps, support patient welfare, and partner with hospitals
              to ensure that no individual is left behind due to financial or
              social barriers.
            </p>
            <div className="about-pillars">
              {[
                { icon: "fa-heart-pulse", label: "Patient-Centered Care" },
                { icon: "fa-shield-halved", label: "Transparent Operations" },
                { icon: "fa-users", label: "Community-Driven" },
                { icon: "fa-globe-asia", label: "Inclusive Outreach" },
              ].map((p) => (
                <div className="pillar" key={p.label}>
                  <i className={`fas ${p.icon}`} />
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
            <a href="#service-plans" className="btn btn-primary">
              Discover Our Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}