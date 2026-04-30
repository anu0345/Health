import { PLANS } from "../../data/siteData";
import "./ServicePlans.css";

export default function ServicePlans() {
  return (
    <section id="service-plans" className="section-padding">
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Affordable Care</p>
          <h2 className="section-title">
            Our <em>Service Plans</em>
          </h2>
        </div>
        <div className="plans-container">
          {PLANS.map((p) => (
            <div
              className={`plan-card scroll-reveal${p.featured ? " featured" : ""}`}
              key={p.badge}
            >
              <div className={`plan-badge${p.featured ? " hot" : ""}`}>
                {p.badge}
              </div>
              {p.title && <div className="plan-title">{p.title}</div>}
              <div className="plan-price">
                {p.price}
                <span>/yr</span>
              </div>
              <ul className="plan-list">
                {p.features.map((f) => (
                  <li key={f}>
                    <i className="fas fa-check-circle" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`plan-btn${p.featured ? " highlighted" : ""}`}
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}