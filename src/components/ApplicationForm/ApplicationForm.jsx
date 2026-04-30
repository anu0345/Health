import { useState } from "react";
import "./ApplicationForm.css";

export function ApplicationFormFloatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className="af-float-btn" onClick={() => setIsOpen(true)}>
        <i className="fas fa-clipboard-list" /> Apply Now
      </button>
      {isOpen && <ApplicationFormModal onClose={() => setIsOpen(false)} />}
    </>
  );
}

function ApplicationFormModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const totalSteps = 4;
  const progress = ((step - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="af-backdrop" onClick={onClose}>
      <div className="af-modal" onClick={(e) => e.stopPropagation()}>
        <button className="af-close" onClick={onClose}>
          <i className="fas fa-times" />
        </button>

        {!submitted ? (
          <>
            <div className="af-header">
              <div className="af-header-left">
                <div className="af-header-icon">
                  <i className="fas fa-file-medical-alt" />
                </div>
                <div>
                  <p className="af-eyebrow">Care Application</p>
                  <h2 className="af-title">Apply for Healthcare Services</h2>
                </div>
              </div>
              <div className="af-step-badge">
                Step {step} <span>/ {totalSteps}</span>
              </div>
            </div>

            <div className="af-progress-wrap">
              <div
                className="af-progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="af-step-pills">
              {["Personal", "Care Type", "Schedule", "Review"].map(
                (label, i) => (
                  <div
                    key={label}
                    className={`af-pill ${i + 1 === step ? "active" : ""} ${
                      i + 1 < step ? "done" : ""
                    }`}
                  >
                    {i + 1 < step ? (
                      <i className="fas fa-check" />
                    ) : (
                      i + 1
                    )}
                    <span className="af-pill-label">{label}</span>
                  </div>
                )
              )}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="af-body">
                {step === 1 && (
                  <div className="af-step">
                    <h3 className="af-step-title">
                      <i className="fas fa-user" /> Personal Information
                    </h3>
                    <div className="af-grid-2">
                      <div className="af-field">
                        <label>Full Name *</label>
                        <input type="text" placeholder="Enter your full name" required />
                      </div>
                      <div className="af-field">
                        <label>Phone Number *</label>
                        <input type="tel" placeholder="+91 98765 43210" required />
                      </div>
                    </div>
                    <div className="af-field">
                      <label>Email Address *</label>
                      <input type="email" placeholder="you@email.com" required />
                    </div>
                    <div className="af-field">
                      <label>Address</label>
                      <input type="text" placeholder="Your address" />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="af-step">
                    <h3 className="af-step-title">
                      <i className="fas fa-hand-holding-heart" /> Care Type
                    </h3>
                    <p className="af-step-hint">
                      Select the type of care you need
                    </p>
                    <div className="af-shift-cards">
                      {[
                        {
                          type: "blue",
                          icon: "fa-home",
                          title: "Home Care",
                          desc: "Care at your residence",
                        },
                        {
                          type: "red",
                          icon: "fa-hospital",
                          title: "Clinical Care",
                          desc: "Hospital-grade care at home",
                        },
                      ].map((s) => (
                        <div
                          key={s.title}
                          className={`af-shift-card af-shift-${s.type}`}
                        >
                          <div className="af-shift-icon">
                            <i className={`fas ${s.icon}`} />
                          </div>
                          <h4>{s.title}</h4>
                          <p>{s.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="af-step">
                    <h3 className="af-step-title">
                      <i className="fas fa-calendar-alt" /> Schedule
                    </h3>
                    <div className="af-field">
                      <label>Preferred Start Date</label>
                      <input type="date" className="af-date-input" />
                    </div>
                    <div className="af-field">
                      <label>Duration</label>
                      <select>
                        <option>1 Month</option>
                        <option>3 Months</option>
                        <option>6 Months</option>
                        <option>1 Year</option>
                      </select>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="af-step">
                    <h3 className="af-step-title">
                      <i className="fas fa-clipboard-check" /> Review
                    </h3>
                    <div className="af-summary">
                      <h4>
                        <i className="fas fa-check-circle" /> Application
                        Summary
                      </h4>
                      <div className="af-summary-grid">
                        <div>
                          <span>Name</span>
                          <strong>John Doe</strong>
                        </div>
                        <div>
                          <span>Phone</span>
                          <strong>+91 9876543210</strong>
                        </div>
                        <div>
                          <span>Care Type</span>
                          <strong>Home Care</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="af-nav">
                {step > 1 ? (
                  <button type="button" className="af-btn-back" onClick={prevStep}>
                    <i className="fas fa-arrow-left" /> Back
                  </button>
                ) : (
                  <div />
                )}
                {step < totalSteps ? (
                  <button type="button" className="btn btn-primary af-btn-next" onClick={nextStep}>
                    Next <i className="fas fa-arrow-right" />
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary af-btn-submit">
                    <i className="fas fa-paper-plane" /> Submit Application
                  </button>
                )}
              </div>
            </form>
          </>
        ) : (
          <div className="af-success">
            <div className="af-success-icon">
              <i className="fas fa-check-circle" />
            </div>
            <h2>Application Submitted!</h2>
            <p>
              Thank you for applying. Our care coordinator will contact you
              within 24 hours.
            </p>
            <div className="af-success-ref">
              <span>Reference ID</span>
              <strong>SAF-2025-001</strong>
            </div>
            <button className="btn btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}