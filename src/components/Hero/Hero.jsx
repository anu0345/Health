import { useState, useEffect, useRef } from "react";
import { LOGO, STATS } from "../../data/siteData";
import AnimatedCounter from "../AnimatedCounter/AnimatedCounter";
import "./Hero.css";

function StatItem({ stat, started }) {
  return (
    <div className="stat">
      <AnimatedCounter
        target={stat.target}
        suffix={stat.suffix}
        label={stat.label}
        started={started}
        duration={3000} // 3 seconds slow animation - starting from 0
      />
    </div>
  );
}

export default function Hero() {
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    // Reset to false initially so counters show 0
    setStatsStarted(false);
    
    const el = statsRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure user sees the 0 first
          setTimeout(() => setStatsStarted(true), 300);
          obs.disconnect();
        }
      },
      { threshold: 0.3, rootMargin: "0px" } // Trigger when 30% visible
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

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
            <path
              d="M0,100 C360,200 1080,0 1440,100 L1440,200 L0,200 Z"
              fill="rgba(255,255,255,0.06)"
            />
            <path
              d="M0,130 C480,230 960,30 1440,130 L1440,200 L0,200 Z"
              fill="rgba(255,255,255,0.04)"
            />
          </svg>
        </div>
        <div className="particles">
          {particles.map((p) => (
            <div
              key={p.id}
              className="particle"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.animDur,
                animationDelay: p.animDelay,
              }}
            />
          ))}
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-logo-wrap reveal">
          <div className="logo-glow" />
          <div className="logo-card">
            <img src={LOGO} alt="SAFHE Logo" className="hero-logo" />
          </div>
          <div className="logo-line line-top" />
          <div className="logo-line line-bottom" />
        </div>
        <div className="hero-text">
          <p className="hero-eyebrow reveal-delay-1">Shree Akshai Healthcare Foundation</p>
          <h1 className="hero-headline reveal-delay-2">
            Healing with
            <br />
            <em>Compassion &amp; Care</em>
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
          {/* Stats section - counters start from 0 and animate */}
          <div className="hero-stats reveal-delay-5" ref={statsRef}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{ display: "contents" }}>
                {i > 0 && <div className="stat-divider" />}
                <StatItem 
                  stat={s} 
                  started={statsStarted} // Controls when counting starts
                />
              </div>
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