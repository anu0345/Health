import { useState, useEffect } from "react";
import { LOGO, NAV_LINKS } from "../../data/siteData";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav id="navbar" className={scrolled ? "scrolled" : ""}>
      <div className="nav-container">
        <a href="#hero" className="nav-brand">
          <img src={LOGO} alt="SAFHE Logo" className="nav-logo" />
          <div className="nav-brand-text">
            <span className="nav-name">SAFHE</span>
            <span className="nav-tagline">Shree Akshai Healthcare Foundation</span>
          </div>
        </a>

        <button
          className={`hamburger${menuOpen ? " active" : ""}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={closeMenu}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}