import { useState } from "react";
import { LOGO, FOOTER_PROGRAMS } from "../../data/siteData";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  return (
    <footer id="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src={LOGO} alt="SAFHE" className="footer-logo" />
            <p>Shree Akshai Healthcare Foundation — dedicated to healing communities with love, integrity, and purpose.</p>
            <div className="social-links">
              {[
                ["fab fa-facebook-f", "Facebook"],
                ["fab fa-instagram", "Instagram"],
                ["fab fa-twitter", "Twitter"],
                ["fab fa-linkedin-in", "LinkedIn"],
                ["fab fa-youtube", "YouTube"],
              ].map(([cls, label]) => (
                <a key={label} href="#" aria-label={label}>
                  <i className={cls} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {[
                ["#about", "About Us"],
                ["#services", "Our Services"],
                ["#mission", "Mission & Vision"],
                ["#service-plans", "Plans"],
                ["#gallery", "Gallery"],
                ["#contact", "Contact"],
              ].map(([href, label]) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Programs</h4>
            <ul>
              {FOOTER_PROGRAMS.map((p) => (
                <li key={p}>
                  <a href="#">{p}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe for news about our camps and initiatives.</p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Your email"
                aria-label="Email for newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  setSubbed(true);
                  setEmail("");
                }}
              >
                <i className="fas fa-paper-plane" />
              </button>
            </div>
            {subbed && (
              <p style={{ color: "#86efac", fontSize: "0.8rem" }}>✓ Subscribed!</p>
            )}
            <p className="footer-note">
              <i className="fas fa-shield-alt" /> Your data is safe with us.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2025 SAFHE – Shree Akshai Healthcare Foundation. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}