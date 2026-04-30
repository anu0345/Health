import { useState, useCallback, useEffect, useRef } from "react";
import { TESTIMONIALS } from "../../data/siteData";
import "./Testimonials.css";

export default function Testimonials() {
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
          <h2 className="section-title">
            Lives <em>Transformed</em>
          </h2>
        </div>

        <div className="testimonials-track-wrap">
          <div className="testimonials-track" ref={trackRef}>
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star" />
                  ))}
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
          <button className="t-arrow left" onClick={goPrev}>
            <i className="fas fa-chevron-left" />
          </button>
          <button className="t-arrow right" onClick={goNext}>
            <i className="fas fa-chevron-right" />
          </button>
        </div>

        <div className="t-dots">
          {TESTIMONIALS.map((_, i) => (
            <div
              key={i}
              className={`t-dot${i === idx ? " active" : ""}`}
              onClick={() => {
                setIdx(i);
                if (trackRef.current)
                  trackRef.current.style.transform = `translateX(-${i * cardW.current}px)`;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}