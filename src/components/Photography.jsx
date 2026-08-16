import Reveal from "./Reveal.jsx";
import { PHOTOGRAPHY } from "../data/photography.js";

export default function Photography({ onOpenGallery }) {
  return (
    <section id="photography" className="photo">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">Photography</div>
              <h2>Frames worth keeping.</h2>
            </div>
          </div>
        </Reveal>
        <div className="photo-gallery">
          {PHOTOGRAPHY.map((p, i) => {
            const hasPhotos = p.images && p.images.length > 0;
            return (
              <Reveal
                key={p.slug}
                delay={i * 60}
                className={`pg-item ${p.layout} ${hasPhotos ? "has-photo" : ""}`}
                as="div"
              >
                {hasPhotos ? (
                  <img
                    className="pg-photo"
                    src={p.images[0].thumb}
                    alt={p.title}
                    loading="lazy"
                    onClick={() => onOpenGallery(p, 0)}
                  />
                ) : (
                  <span className="ph-label">[{p.title}]</span>
                )}
                {hasPhotos && p.images.length > 1 && (
                  <span className="pg-count">{p.images.length} photos</span>
                )}
                <div className="pg-cap">
                  <span className="dot"></span>
                  {p.title} · {p.category}
                  {p.aperture !== "—" ? ` · ${p.aperture} · ${p.shutter} · ${p.iso}` : ""}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
