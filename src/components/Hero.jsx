import { prefersReducedMotion } from "../utils/motion.js";

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true"></div>
      <div className="wrap">
        <div className="hero-kicker">Frames &amp; Code — Kathmandu</div>
        <h1 className="hero-title">
          Building interfaces.<br />
          <em>Capturing</em> moments.
        </h1>
        <p className="hero-sub">
          I'm Prashanna — a frontend developer and photographer. I spend my time between
          component trees and contact sheets, building interfaces by day and chasing light
          in between.
        </p>
        <div className="hero-cta">
          <button className="btn primary" onClick={() => scrollTo("#work")}>
            Explore My Work <span className="arrow">→</span>
          </button>
          <button className="btn" onClick={() => scrollTo("#contact")}>
            Contact Me <span className="arrow">→</span>
          </button>
        </div>
      </div>
      <div className="scroll-cue"><span className="line"></span> Scroll</div>
      <div className="hero-meta">
        LAT [—] · LON [—]<br />
        FRONTEND DEV / PHOTOGRAPHER
      </div>
    </section>
  );
}
