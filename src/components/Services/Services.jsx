import { SERVICES } from "../../data/siteData";
import ServiceModal from "../ServiceModal/ServiceModal";
import "./Services.css";

export default function Services() {
  return (
    <section id="services">
      <div className="services-bg-pattern" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="section-title">
            Our <em>Healthcare Services</em>
          </h2>
          <p className="section-sub">
            Comprehensive care designed around the needs of every patient and
            community.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div
              className="service-card scroll-reveal"
              key={s.title}
              style={{ "--delay": s.delay }}
            >
              <div className="service-icon-wrap">
                <i className={`fas ${s.icon}`} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#contact" className="service-link">
                Learn more <i className="fas fa-arrow-right" />
              </a>
            </div>
          ))}
        </div>
      </div>
      <ServiceModal />
    </section>
  );
}