import { LOGO, VALUES } from "../../data/siteData";
import "./Mission.css";

export default function Mission() {
  return (
    <section id="mission">
      <div className="mission-gradient" />
      <div className="container">
        <div className="mission-grid">
          <div className="mission-card scroll-reveal">
            <div className="mission-icon">
              <i className="fas fa-bullseye" />
            </div>
            <h3>Our Mission</h3>
            <p>
              Promote Quality of Life by Providing World Class Home Health Care
              Services with Integrity, Respect and Dignity to Achieve Physical,
              Emotional, and Social Well-being through Advancements in Technology
              to Improve Care, Operations, and Services.
            </p>
            <div className="mission-deco" />
          </div>

          <div className="mission-center scroll-reveal">
            <img src={LOGO} alt="SAFHE" className="mission-logo" />
            <p className="mission-quote">
              <em>"Health is a Human Right, Not a Privilege."</em>
            </p>
          </div>

          <div className="mission-card scroll-reveal">
            <div className="mission-icon vision">
              <i className="fas fa-eye" />
            </div>
            <h3>Our Vision</h3>
            <p>
              To Become the Leading and Preferred Home Health Care Service
              Provider at Industry Quality Standards through Cost-effective
              Delivery models.
            </p>
            <div className="mission-deco" />
          </div>
        </div>

        <div className="values-row scroll-reveal">
          {VALUES.map((v) => (
            <div className="value-item" key={v.label}>
              <i className={`fas ${v.icon}`} />
              <span>{v.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}