import { GALLERY_ITEMS } from "../../data/siteData";
import "./Gallery.css";

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Our Moments</p>
          <h2 className="section-title">
            Gallery of <em>Hope &amp; Action</em>
          </h2>
        </div>
        <div className="gallery-grid scroll-reveal">
          {GALLERY_ITEMS.map((g) => (
            <div
              className={`gallery-item${g.cls ? " " + g.cls : ""}`}
              key={g.label}
            >
              <div className={`gallery-placeholder ${g.ph}`}>
                <i className={`fas ${g.icon}`} />
                <span>{g.label}</span>
              </div>
              <div className="gallery-overlay">
                <p>{g.overlay}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}