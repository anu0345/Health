// ═══════════════════════════════════════════════════════════
//  SAFHE – Shree Akshai Healthcare Foundation
//  React Version — Converted from index.html + style.css
//  All content, classes, and structure are exactly same.
//  External deps: Font Awesome CDN (loaded via index.html)
// ═══════════════════════════════════════════════════════════

import { useState, useEffect, useRef, useCallback } from "react";


// ═══════════════════════════════════════════════════════════
//  STACKED SCROLL ANIMATION  (Skiper16-style)
//  — Hero is static base
//  — Each section sticks to top and scales down as the NEXT
//    card slides up over it, creating a card-stack "drop" effect
//  — overflow:hidden on <section> would break sticky, so we
//    wrap with an outer div that is sticky + clips, and render
//    children inside that (sections keep their own CSS intact)
// ═══════════════════════════════════════════════════════════

function StackedSection({ children, index, total }) {
  const outerRef = useRef(null);
  const [style, setStyle] = useState({ scale: 1, opacity: 1, borderRadius: 0 });

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const onScroll = () => {
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight;
      // scrolledPast: how many px this card has gone above the viewport top
      const scrolledPast = -rect.top;

      if (scrolledPast <= 0) {
        setStyle({ scale: 1, opacity: 1, borderRadius: 0 });
        return;
      }

      // progress 0→1 as card moves one vh above viewport
      const progress = Math.min(scrolledPast / vh, 1);
      const isLast = index === total - 1;

      const scale        = Math.max(1 - progress * 0.09, 0.88);
      const opacity      = isLast ? 1 : Math.max(1 - progress * 0.3, 0.7);
      const borderRadius = (1 - scale) * 280;

      setStyle({ scale, opacity, borderRadius });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [index, total]);

  return (
    // Outer: sticky + overflow visible so sticky works correctly
    <div
      ref={outerRef}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10 + index,
        // overflow MUST be visible here for sticky to function
      }}
    >
      {/* Inner: applies transform + clip so content is contained */}
      <div
        style={{
          transformOrigin: "top center",
          transform: `scale(${style.scale})`,
          opacity: style.opacity,
          borderRadius: `${style.borderRadius}px`,
          overflow: "hidden",
          transition: "transform 0.04s linear, opacity 0.04s linear, border-radius 0.04s linear",
          willChange: "transform, opacity",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// The sections we want to stack (Hero is outside — it's the base)
const STACKED_SECTIONS = [
  "about",
  "services",
  "mission",
  "service-plans",
  "our-process",
  "benefits",
  "contact",
];

// ─── Logo placeholder path (replace with your actual logo) ──
const LOGO = "SAFHE Logo.jpeg";

// ═══════════════════════════════════════════════════════════
//  DATA — extracted from original HTML
// ═══════════════════════════════════════════════════════════

const NAV_LINKS = [
  { href: "#about",         label: "About" },
  { href: "#services",      label: "Services" },
  { href: "#mission",       label: "Mission" },
  { href: "#service-plans", label: "Plans" },
  { href: "#our-process",   label: "Process" },
  { href: "#benefits",      label: "Benefits" },
];

const STATS = [
  { target: 12000, suffix: "+", label: "Lives Touched" },
  { target: 150,   suffix: "+", label: "Health Camps" },
  { target: 500,   suffix: "+", label: "Partner Hospitals" },
];

const SERVICES = [
  {
    icon: "fa-stethoscope", delay: "0s",
    title: "Home Care Services",
    desc: "The need for home care services is growing rapidly as people's work and personal lives are becoming increasingly intertwined, making it difficult for them to care for the loved ones and those in need. Shree Akshai Healthcare has partnered with the most reputable hospitals to provide affordable, high-quality care. Our caretakers are highly qualified and trained in maintaining hygiene and promoting overall health.",
  },
  {
    icon: "fa-vial", delay: "0.1s",
    title: "Home Doctor Consultation",
    desc: "When you are tired of making frequent trips to hospitals, dealing with long wait times, or facing the hassle of traveling, you can consult with our doctors. Shree Akshai Healthcare enable you to access doctor consultations from the comfort of your home. The service is provided to clients who are unable to leave their homes due to any reason. We connect patients with qualified doctors in and around your region.",
  },
  {
    icon: "fa-pills", delay: "0.2s",
    title: "Elderly Care",
    desc: "We believe in the importance of the human touch, so we invest in building a strong team of nurses and caregivers who are technically skilled and compassionate regarding elder care at home. Our Elder Care Services are designed to provide a comfortable and caring environment for elderly individuals, ensuring their well-being and enhancing their quality of life.",
  },
  {
    icon: "fa-baby", delay: "0.3s",
    title: "Diagnostic Services",
    desc: "The convenience of comprehensive diagnostic services without the hassle of leaving your home. Akshai provide complete healthcare solution, dedicated to bringing accurate and efficient diagnostics right to your doorstep. Akshai diagnostics includes the clinical services of Pathology and Radiology.",
  },
  {
    icon: "fa-brain", delay: "0.4s",
    title: "Equipment Rentals and Sales",
    desc: "Medical equipment is fundamental to modern healthcare delivery. It is prudent to rent any product which is going to be used temporarily instead of buying and owning it. The most commonly used medical equipment for Home Care of Patients are the wheel chair, commode wheel chair, oxygen concentrator, BiPAP, CPAP, back rests, fowler hospital beds, semi fowler beds and mattress.",
  },
  {
    icon: "fa-wheelchair", delay: "0.5s",
    title: "Critical Care Services",
    desc: "ICU Setup at Home: Proper medical care and comfort are most important requirements for critically ill patients. Intensive Care Unit nurse ensures that the critically ill patient receive the best medical attention, care, and maximum comfort. With ICU care at home, your dear family member would receive the right attention all the time conveniently at your home.",
  },
];

const VALUES = [
  { icon: "fa-dove",          label: "Compassion" },
  { icon: "fa-balance-scale", label: "Excellence" },
  { icon: "fa-lightbulb",     label: "Personalized Care" },
  { icon: "fa-handshake",     label: "Integrity" },
  { icon: "fa-infinity",      label: "Collaboration" },
  { icon: "fa-handshake",     label: "Respect and Dignity" },
];

const PLANS = [
  {
    badge: "Basic", price: "₹10,000", featured: false,
    features: ["2 Physician Visits","2 Nursing Assistant Visits","2 Teleconsultations","Monthly Med Refills"],
  },
  {
    badge: "Classic", price: "₹18,000", featured: false,
    features: ["2 Physician Visits","4 Nursing Assistant Visits","Full Body Checkup","1 Counselling Session"],
  },
  {
    badge: "Most Popular", title: "Elite Care", price: "₹24,000", featured: true,
    features: ["3 Physician Visits","6 Nursing Assistant Visits","Bi-Annual Blood Tests","2 Counselling Sessions"],
  },
  {
    badge: "Premium", price: "₹36,000", featured: false,
    features: ["4 Physician Visits","12 Nursing Assistant Visits","Quarterly Blood Tests","3 Counselling Sessions"],
  },
];

const TESTIMONIALS = [
  { initial: "R", name: "Ramesh Kumar", role: "Farmer, Erode District",
    text: "SAFHE's free camp changed my life. I was diagnosed with diabetes early and received medicines at no cost. Their doctors truly care about people." },
  { initial: "L", name: "Lakshmi Devi", role: "Homemaker, Coimbatore",
    text: "As a single mother, I couldn't afford my prenatal checkups. SAFHE's Mahila program supported me through my entire pregnancy. I'm grateful beyond words." },
  { initial: "S", name: "Selvam Murugan", role: "Daily Wage Worker, Salem",
    text: "My son needed an urgent surgery that I could never fund. SAFHE's Sahara Fund made it possible. He is healthy and back in school today." },
  { initial: "P", name: "Priya Nataraj", role: "Teacher, Tiruppur",
    text: "The mental wellness workshops helped me understand and manage my anxiety. SAFHE brought professional help to our village for free — truly noble work." },
  { initial: "A", name: "Arumugam V", role: "Village Panchayat Leader",
    text: "Our village had never seen a blood camp before. SAFHE organized one and collected over 80 units. The community came together beautifully." },
];

const GALLERY_ITEMS = [
  { cls: "g-tall", ph: "p1", icon: "fa-tent-medical",   label: "Health Camp 2024",     overlay: "Arogya Setu Camp — Erode" },
  { cls: "",        ph: "p2", icon: "fa-child",          label: "Bal Swasthya Drive",   overlay: "Child Health Screening" },
  { cls: "",        ph: "p3", icon: "fa-droplet",        label: "Blood Donation",        overlay: "Jeevan Raksha Camp" },
  { cls: "g-wide",  ph: "p4", icon: "fa-users",          label: "Team SAFHE",            overlay: "Our Dedicated Volunteers" },
  { cls: "",        ph: "p5", icon: "fa-venus",          label: "Women's Health",        overlay: "Mahila Swasthya Yojana" },
];

const PROCESS_STEPS = [
  {
    step: "01", icon: "fa-phone-volume", color: "blue",
    title: "Initial Enquiry",
    desc: "Call or fill our contact form. Our care coordinator will reach out within 2 hours to understand your specific healthcare needs.",
  },
  {
    step: "02", icon: "fa-clipboard-list", color: "red",
    title: "Needs Assessment",
    desc: "A qualified nurse or doctor visits your home to conduct a thorough assessment and create a personalized care plan tailored to you.",
  },
  {
    step: "03", icon: "fa-user-nurse", color: "blue",
    title: "Care Team Assignment",
    desc: "We match you with the most suitable caregiver, nurse, or doctor based on your medical condition, language, and preferences.",
  },
  {
    step: "04", icon: "fa-house-medical", color: "red",
    title: "Care Begins at Home",
    desc: "Your dedicated care team begins service at your chosen time. All visits are monitored for quality, safety, and timely delivery.",
  },
  {
    step: "05", icon: "fa-chart-line", color: "blue",
    title: "Progress Monitoring",
    desc: "Regular health updates are shared with family. Our coordinators do weekly check-ins to ensure the care plan is working effectively.",
  },
  {
    step: "06", icon: "fa-heart-circle-check", color: "red",
    title: "Ongoing Support",
    desc: "We provide 24/7 helpline access. Plans can be upgraded or adjusted anytime as your health needs evolve.",
  },
];

const BENEFITS = [
  {
    icon: "fa-house-chimney-medical", color: "blue",
    title: "Care at Your Doorstep",
    desc: "No travel stress. World-class medical care delivered right to your home — safe, comfortable, and familiar.",
    stat: "100%", statLabel: "Home Delivery",
  },
  {
    icon: "fa-indian-rupee-sign", color: "red",
    title: "Affordable Plans",
    desc: "Transparent pricing with no hidden costs. Plans starting from ₹10,000/yr — quality care that fits every budget.",
    stat: "4", statLabel: "Flexible Plans",
  },
  {
    icon: "fa-user-doctor", color: "blue",
    title: "Qualified Professionals",
    desc: "All our doctors, nurses, and caregivers are certified, background-verified, and trained in compassionate care.",
    stat: "500+", statLabel: "Expert Staff",
  },
  {
    icon: "fa-clock", color: "red",
    title: "24/7 Availability",
    desc: "Medical emergencies don't follow schedules. Our helpline and on-call doctors are available round the clock.",
    stat: "24/7", statLabel: "Support",
  },
  {
    icon: "fa-shield-heart", color: "blue",
    title: "Safety First",
    desc: "Strict hygiene protocols, regular staff health checks, and PPE-compliant care for every patient visit.",
    stat: "Zero", statLabel: "Compromise on Safety",
  },
  {
    icon: "fa-people-group", color: "red",
    title: "Family Peace of Mind",
    desc: "Regular updates, transparent reporting, and family consultation keep your loved ones always in the loop.",
    stat: "12,000+", statLabel: "Families Served",
  },
];

const FOOTER_QUICK = ["About Us","Our Services","Mission & Vision","Plans","Process","Benefits","Contact"];
const FOOTER_PROGRAMS = ["Arogya Setu Camp","Bal Swasthya","Mahila Swasthya","Jeevan Raksha Drive","Sahara Patient Fund"];

// ═══════════════════════════════════════════════════════════
//  HOOKS
// ═══════════════════════════════════════════════════════════

// Scroll reveal hook using IntersectionObserver
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".scroll-reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Counter animation hook — page reload pana porum, always 0 la irundhu count aagum
function useCounter(target, started) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    setVal(0); // always reset first
    if (!started) return;
    let current = 0;
    const totalFrames = 80;
    const increment = target / totalFrames;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);
  return val;
}

// ═══════════════════════════════════════════════════════════
//  COMPONENTS
// ═══════════════════════════════════════════════════════════

// ── Loader ───────────────────────────────────────────────
function Loader({ hidden }) {
  return (
    <div id="loader" className={hidden ? "hidden" : ""}>
      <div className="loader-inner">
        <img src={LOGO} alt="SAFHE Logo" className="loader-logo" />
        <div className="loader-bar"><div className="loader-fill" /></div>
        <p className="loader-text">Caring for Lives, Building Futures</p>
      </div>
    </div>
  );
}

// ── Navbar ───────────────────────────────────────────────
function Navbar() {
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
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>

        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={closeMenu}>{l.label}</a>
            </li>
          ))}
          <li><a href="#contact" className="nav-cta" onClick={closeMenu}>Contact Us</a></li>
        </ul>
      </div>
    </nav>
  );
}

// ── Stat Counter ─────────────────────────────────────────
function StatItem({ stat, started }) {
  const val = useCounter(stat.target, started);
  return (
    <div className="stat">
      <span className="stat-num">{val.toLocaleString()}</span>
      <span>{stat.suffix}</span>
      <span className="stat-label">{stat.label}</span>
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────
function Hero() {
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  // Page load / reload pana porum — stats section viewport-la irundhalum
  // illanalum trigger aagum. threshold:0 = element 1px varum podhu fire.
  useEffect(() => {
    setStatsStarted(false); // reset on every mount (i.e. every page load)

    const el = statsRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay so loader hides first, then counter starts
          setTimeout(() => setStatsStarted(true), 300);
          obs.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Generate floating particles (memo-ized — won't re-create on re-render)
  const particles = useRef(
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animDur: `${6 + Math.random() * 8}s`,
      animDelay: `${Math.random() * 6}s`,
      size: `${3 + Math.random() * 4}px`,
    }))
  ).current;

  return (
    <section id="hero">
      <div className="hero-bg">
        <div className="hero-shape s1" />
        <div className="hero-shape s2" />
        <div className="hero-shape s3" />
        <div className="hero-wave">
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path d="M0,100 C360,200 1080,0 1440,100 L1440,200 L0,200 Z" fill="rgba(255,255,255,0.06)" />
            <path d="M0,130 C480,230 960,30 1440,130 L1440,200 L0,200 Z" fill="rgba(255,255,255,0.04)" />
          </svg>
        </div>
        <div className="particles">
          {particles.map(p => (
            <div key={p.id} className="particle" style={{
              left: p.left, width: p.size, height: p.size,
              animationDuration: p.animDur, animationDelay: p.animDelay,
            }} />
          ))}
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-logo-wrap reveal">
          <img src={LOGO} alt="SAFHE Logo" className="hero-logo" />
          <div className="hero-logo-ring" />
        </div>
        <div className="hero-text">
          <p className="hero-eyebrow reveal-delay-1">Shree Akshai Healthcare Foundation</p>
          <h1 className="hero-headline reveal-delay-2">
            Healing with<br /><em>Compassion &amp; Care</em>
          </h1>
          <p className="hero-sub reveal-delay-3">
            Dedicated to providing accessible, quality healthcare to every individual —
            nurturing healthier communities through innovation, empathy, and service.
          </p>
          <div className="hero-actions reveal-delay-4">
            <a href="#service-plans" className="btn btn-primary">
              <i className="fas fa-hand-holding-heart" /> Our Plans
            </a>
            <a href="#contact" className="btn btn-outline">
              <i className="fas fa-phone-alt" /> Get in Touch
            </a>
          </div>
          <div className="hero-stats reveal-delay-5" ref={statsRef}>
            {STATS.map((s, i) => (
              <>
                {i > 0 && <div key={`div-${i}`} className="stat-divider" />}
                <StatItem key={s.label} stat={s} started={statsStarted} />
              </>
            ))}
          </div>
        </div>
      </div>
      <a href="#about" className="hero-scroll-cue">
        <i className="fas fa-chevron-down" />
      </a>
    </section>
  );
}

// ── About ────────────────────────────────────────────────
function About() {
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
            <h2 className="section-title">A Foundation Built on <em>Trust &amp; Service</em></h2>
            <p className="about-lead">
              SAFHE — Shree Akshai Healthcare Foundation — is a non-profit organization committed to
              bridging the healthcare gap across underserved communities in India.
            </p>
            <p className="about-body">
              Founded with a vision of universal health access, we operate free medical camps,
              support patient welfare, and partner with hospitals to ensure that no individual is
              left behind due to financial or social barriers.
            </p>
            <div className="about-pillars">
              {[
                { icon: "fa-heart-pulse",    label: "Patient-Centered Care" },
                { icon: "fa-shield-halved",  label: "Transparent Operations" },
                { icon: "fa-users",          label: "Community-Driven" },
                { icon: "fa-globe-asia",     label: "Inclusive Outreach" },
              ].map(p => (
                <div className="pillar" key={p.label}>
                  <i className={`fas ${p.icon}`} />
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
            <a href="#service-plans" className="btn btn-primary">Discover Our Work</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Services ─────────────────────────────────────────────
function Services() {
  return (
    <section id="services">
      <div className="services-bg-pattern" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="section-title">Our <em>Healthcare Services</em></h2>
          <p className="section-sub">Comprehensive care designed around the needs of every patient and community.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map(s => (
            <div className="service-card scroll-reveal" key={s.title} style={{ "--delay": s.delay }}>
              <div className="service-icon-wrap"><i className={`fas ${s.icon}`} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#contact" className="service-link">
                Learn more <i className="fas fa-arrow-right" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Mission & Vision ─────────────────────────────────────
function Mission() {
  return (
    <section id="mission">
      <div className="mission-gradient" />
      <div className="container">
        <div className="mission-grid">
          <div className="mission-card scroll-reveal">
            <div className="mission-icon"><i className="fas fa-bullseye" /></div>
            <h3>Our Mission</h3>
            <p>
              Promote Quality of Life by Providing World Class Home Health Care Services with Integrity,
              Respect and Dignity to Achieve Physical, Emotional, and Social Well-being through
              Advancements in Technology to Improve Care, Operations, and Services.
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
            <div className="mission-icon vision"><i className="fas fa-eye" /></div>
            <h3>Our Vision</h3>
            <p>
              To Become the Leading and Preferred Home Health Care Service Provider at Industry
              Quality Standards through Cost-effective Delivery models.
            </p>
            <div className="mission-deco" />
          </div>
        </div>

        <div className="values-row scroll-reveal">
          {VALUES.map(v => (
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

// ── Service Plans ────────────────────────────────────────
function ServicePlans() {
  return (
    <section id="service-plans" className="section-padding">
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Affordable Care</p>
          <h2 className="section-title">Our <em>Service Plans</em></h2>
        </div>
        <div className="plans-container">
          {PLANS.map(p => (
            <div className={`plan-card scroll-reveal${p.featured ? " featured" : ""}`} key={p.badge}>
              <div className={`plan-badge${p.featured ? " hot" : ""}`}>{p.badge}</div>
              {p.title && <div className="plan-title">{p.title}</div>}
              <div className="plan-price">{p.price}<span>/yr</span></div>
              <ul className="plan-list">
                {p.features.map(f => (
                  <li key={f}><i className="fas fa-check-circle" /> {f}</li>
                ))}
              </ul>
              <a href="#contact" className={`plan-btn${p.featured ? " highlighted" : ""}`}>Choose Plan</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Our Process ──────────────────────────────────────────
function OurProcess() {
  return (
    <section id="our-process">
      {/* Diagonal accent top */}
      <div className="process-top-accent" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">How It Works</p>
          <h2 className="section-title">Our Simple <em>Care Process</em></h2>
          <p className="section-sub">
            From your first call to ongoing care — we make healthcare at home effortless and reliable.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((s, i) => (
            <div
              className={`process-card scroll-reveal process-${s.color}`}
              key={s.step}
              style={{ "--delay": `${i * 0.1}s` }}
            >
              {/* Connector line (visible on desktop between cards) */}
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

        {/* Bottom CTA */}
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

// ── Benefits ─────────────────────────────────────────────
function Benefits() {
  return (
    <section id="benefits">
      <div className="benefits-bg-blob b1" />
      <div className="benefits-bg-blob b2" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Why Choose Us</p>
          <h2 className="section-title">The SAFHE <em>Advantage</em></h2>
          <p className="section-sub">
            Thousands of families trust us — here's why we stand apart.
          </p>
        </div>

        {/* Big feature highlight */}
        <div className="benefits-hero scroll-reveal">
          <div className="benefits-hero-text">
            <span className="benefits-hero-badge">
              <i className="fas fa-trophy" /> Trusted Since 2018
            </span>
            <h3>
              Professional Healthcare,<br />
              <em>Without Leaving Home</em>
            </h3>
            <p>
              SAFHE bridges the gap between hospital-quality care and the comfort of your home.
              With trained professionals, transparent processes, and a heart for service — we're
              not just a healthcare provider, we're your family's health partner.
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
              <img src="SAFHE Logo.jpeg" alt="SAFHE" className="bhv-logo" />
            </div>
            {/* Orbiting badges */}
            {[
              { cls: "orb-1", icon: "fa-heart-pulse",   label: "Care" },
              { cls: "orb-2", icon: "fa-shield-heart",   label: "Safe" },
              { cls: "orb-3", icon: "fa-star",           label: "Quality" },
              { cls: "orb-4", icon: "fa-hand-holding-heart", label: "Trust" },
            ].map(o => (
              <div className={`bhv-orb ${o.cls}`} key={o.cls}>
                <i className={`fas ${o.icon}`} />
                <span>{o.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits cards grid */}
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
function Testimonials() {
  const [idx, setIdx] = useState(0);
  const cardW = useRef(0);
  const trackRef = useRef(null);

  const updateCardWidth = useCallback(() => {
    const card = document.querySelector(".testimonial-card");
    if (card) cardW.current = card.offsetWidth + 24;
  }, []);

  useEffect(() => {
    updateCardWidth();
    window.addEventListener("resize", updateCardWidth);
    return () => window.removeEventListener("resize", updateCardWidth);
  }, [updateCardWidth]);

  const goNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.parentElement.offsetWidth;
    const nextIdx = (idx + 1) * cardW.current > maxScroll ? 0 : idx + 1;
    setIdx(nextIdx);
    track.style.transform = `translateX(-${nextIdx * cardW.current}px)`;
  };

  const goPrev = () => {
    const nextIdx = idx > 0 ? idx - 1 : 0;
    setIdx(nextIdx);
    if (trackRef.current)
      trackRef.current.style.transform = `translateX(-${nextIdx * cardW.current}px)`;
  };

  return (
    <section id="testimonials">
      <div className="testimonials-bg" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Real Stories</p>
          <h2 className="section-title">Lives <em>Transformed</em></h2>
        </div>

        <div className="testimonials-track-wrap">
          <div className="testimonials-track" ref={trackRef}>
            {TESTIMONIALS.map(t => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
                </div>
                <p>"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.initial}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="t-arrow left" onClick={goPrev}><i className="fas fa-chevron-left" /></button>
          <button className="t-arrow right" onClick={goNext}><i className="fas fa-chevron-right" /></button>
        </div>

        <div className="t-dots">
          {TESTIMONIALS.map((_, i) => (
            <div key={i} className={`t-dot${i === idx ? " active" : ""}`}
              onClick={() => {
                setIdx(i);
                if (trackRef.current) trackRef.current.style.transform = `translateX(-${i * cardW.current}px)`;
              }} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Gallery ──────────────────────────────────────────────
function Gallery() {
  return (
    <section id="gallery">
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Our Moments</p>
          <h2 className="section-title">Gallery of <em>Hope &amp; Action</em></h2>
        </div>
        <div className="gallery-grid scroll-reveal">
          {GALLERY_ITEMS.map(g => (
            <div className={`gallery-item${g.cls ? " " + g.cls : ""}`} key={g.label}>
              <div className={`gallery-placeholder ${g.ph}`}>
                <i className={`fas ${g.icon}`} />
                <span>{g.label}</span>
              </div>
              <div className="gallery-overlay"><p>{g.overlay}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ fname:"", lname:"", email:"", phone:"", subject:"", message:"" });
  const [success, setSuccess] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSuccess(true);
    setForm({ fname:"", lname:"", email:"", phone:"", subject:"", message:"" });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section id="contact">
      <div className="contact-accent" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Reach Out</p>
          <h2 className="section-title">Get in <em>Touch with Us</em></h2>
          <p className="section-sub">Whether you want to volunteer, donate, or seek our services — we're here for you.</p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info scroll-reveal">
            {[
              { icon: "fa-map-marker-alt", label: "Address",       val: <>Shree Akshai Healthcare Foundation,<br />Coimbatore, Tamil Nadu, India – 641001</> },
              { icon: "fa-phone",          label: "Phone",         val: "+91 98765 43210" },
              { icon: "fa-envelope",       label: "Email",         val: "info@safhe.org" },
              { icon: "fa-clock",          label: "Working Hours", val: "Mon – Sat: 9:00 AM – 6:00 PM" },
            ].map(c => (
              <div className="contact-info-item" key={c.label}>
                <div className="ci-icon"><i className={`fas ${c.icon}`} /></div>
                <div><strong>{c.label}</strong><p>{c.val}</p></div>
              </div>
            ))}
            <div className="map-embed">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125326.28396014396!2d76.89518!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1680000000000"
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="SAFHE Location"
              />
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap scroll-reveal">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fname">First Name</label>
                  <input type="text" id="fname" placeholder="Ravi" required value={form.fname} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="lname">Last Name</label>
                  <input type="text" id="lname" placeholder="Kumar" required value={form.lname} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="you@email.com" required value={form.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" value={form.subject} onChange={handleChange}>
                  <option value="">Select a topic</option>
                  <option>Volunteer with Us</option>
                  <option>Donation Enquiry</option>
                  <option>Medical Assistance</option>
                  <option>Partnership / Collaboration</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows="5" placeholder="How can we help you?" required value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" className="btn btn-primary full-width">
                <i className="fas fa-paper-plane" /> Send Message
              </button>
              {success && (
                <div className="form-success show">
                  <i className="fas fa-circle-check" /> Thank you! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────
function Footer() {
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
              {[["fab fa-facebook-f","Facebook"],["fab fa-instagram","Instagram"],["fab fa-twitter","Twitter"],["fab fa-linkedin-in","LinkedIn"],["fab fa-youtube","YouTube"]].map(([cls, label]) => (
                <a key={label} href="#" aria-label={label}><i className={cls} /></a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {[["#about","About Us"],["#services","Our Services"],["#mission","Mission & Vision"],["#service-plans","Plans"],["#gallery","Gallery"],["#contact","Contact"]].map(([href, label]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Programs</h4>
            <ul>
              {FOOTER_PROGRAMS.map(p => <li key={p}><a href="#">{p}</a></li>)}
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe for news about our camps and initiatives.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" aria-label="Email for newsletter"
                value={email} onChange={e => setEmail(e.target.value)} />
              <button className="btn btn-primary" onClick={e => { e.preventDefault(); setSubbed(true); setEmail(""); }}>
                <i className="fas fa-paper-plane" />
              </button>
            </div>
            {subbed && <p style={{color:"#86efac",fontSize:"0.8rem"}}>✓ Subscribed!</p>}
            <p className="footer-note"><i className="fas fa-shield-alt" /> Your data is safe with us.</p>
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

// ── Scroll To Top ────────────────────────────────────────
function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button id="scrollTop" className={visible ? "visible" : ""}
      aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <i className="fas fa-chevron-up" />
    </button>
  );
}

// ═══════════════════════════════════════════════════════════
//  APP ROOT
// ═══════════════════════════════════════════════════════════
export default function App() {
  const [loaderHidden, setLoaderHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaderHidden(true), 2000);
    return () => clearTimeout(t);
  }, []);

  useScrollReveal();

  // Stacked sections list (same order as render)
  const sections = [
    <About />,
    <Services />,
    <Mission />,
    <ServicePlans />,
    <OurProcess />,
    <Benefits />,
    <Contact />,
  ];

  return (
    <>
      <Loader hidden={loaderHidden} />
      <Navbar />

      {/* Hero is the base — sits behind everything, NOT stacked */}
      <Hero />

      {/*
        Each section wraps in StackedSection:
        — position: sticky → pins to top as user scrolls
        — scale shrinks as next section slides over it
        — Gives the "card stack drop" effect from the video
      */}
      <div style={{ position: "relative" }}>
        {sections.map((section, i) => (
          <StackedSection key={i} index={i} total={sections.length}>
            {section}
          </StackedSection>
        ))}
      </div>

      {/* Footer & ScrollTop outside stack — normal flow */}
      <Footer />
      <ScrollTop />
    </>
  );
}
