import { LOGO, BENEFITS } from "../../data/siteData";
import "./Benefits.css";

export default function Benefits() {
  return (
    <section id="benefits">
      <div className="benefits-bg-blob b1" />
      <div className="benefits-bg-blob b2" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Why Choose Us</p>
          <h2 className="section-title">
            The SAFHE <em>Advantage</em>
          </h2>
          <p className="section-sub">
            Thousands of families trust us — here's why we stand apart.
          </p>
        </div>

        <div className="benefits-hero scroll-reveal">
          <div className="benefits-hero-text">
            <span className="benefits-hero-badge">
              <i className="fas fa-trophy" /> Trusted Since 2018
            </span>
            <h3>
              Professional Healthcare,
              <br />
              <em>Without Leaving Home</em>
            </h3>
            <p>
              SAFHE bridges the gap between hospital-quality care and the
              comfort of your home. With trained professionals, transparent
              processes, and a heart for service — we're not just a healthcare
              provider, we're your family's health partner.
            </p>
            <div className="benefits-hero-stats">
              <div className="bh-stat">
                <span className="bh-num">12,000+</span>
                <span className="bh-label">Patients Served</span>
              </div>
              <div className="bh-stat">
                <span className="bh-num">150+</span>
                <span className="bh-label">Health Camps</span>
              </div>
              <div className="bh-stat">
                <span className="bh-num">98%</span>
                <span className="bh-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>
          <div className="benefits-hero-visual">
            <div className="bhv-ring bhv-ring-1" />
            <div className="bhv-ring bhv-ring-2" />
            <div className="bhv-center">
              <img src={LOGO} alt="SAFHE" className="bhv-logo" />
            </div>
            {[
              { cls: "orb-1", icon: "fa-heart-pulse", label: "Care" },
              { cls: "orb-2", icon: "fa-shield-heart", label: "Safe" },
              { cls: "orb-3", icon: "fa-star", label: "Quality" },
              { cls: "orb-4", icon: "fa-hand-holding-heart", label: "Trust" },
            ].map((o) => (
              <div className={`bhv-orb ${o.cls}`} key={o.cls}>
                <i className={`fas ${o.icon}`} />
                <span>{o.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="benefits-grid">
          {BENEFITS.map((b, i) => (
            <div
              className={`benefit-card scroll-reveal benefit-${b.color}`}
              key={b.title}
              style={{ "--delay": `${i * 0.1}s` }}
            >
              <div className="benefit-card-top">
                <div className="benefit-icon-wrap">
                  <i className={`fas ${b.icon}`} />
                </div>
                <div className="benefit-stat-badge">
                  <span className="bsb-num">{b.stat}</span>
                  <span className="bsb-label">{b.statLabel}</span>
                </div>
              </div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
              <div className="benefit-card-bar" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}