import { PROCESS_STEPS } from "../../data/siteData";
import "./OurProcess.css";

export default function OurProcess() {
  return (
    <section id="our-process">
      <div className="process-top-accent" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">How It Works</p>
          <h2 className="section-title">
            Our Simple <em>Care Process</em>
          </h2>
          <p className="section-sub">
            From your first call to ongoing care — we make healthcare at home
            effortless and reliable.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((s, i) => (
            <div
              className={`process-card scroll-reveal process-${s.color}`}
              key={s.step}
              style={{ "--delay": `${i * 0.1}s` }}
            >
              {i < PROCESS_STEPS.length - 1 && i % 3 !== 2 && (
                <div className="process-connector" />
              )}
              <div className="process-step-num">{s.step}</div>
              <div className="process-icon-wrap">
                <i className={`fas ${s.icon}`} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="process-cta scroll-reveal">
          <div className="process-cta-inner">
            <i className="fas fa-phone-volume process-cta-icon" />
            <div>
              <h3>Ready to Get Started?</h3>
              <p>Our care coordinators are available Mon–Sat, 9AM–6PM</p>
            </div>
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-arrow-right" /> Book a Free Assessment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}