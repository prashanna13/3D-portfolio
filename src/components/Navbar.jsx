import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/site.js";
import { prefersReducedMotion } from "../utils/motion.js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a className="logo" href="#home" onClick={(e) => { e.preventDefault(); go("#home"); }}>
            Prashanna <span>Maharjan</span>
          </a>
          <nav className="links">
            {NAV_ITEMS.map((item) => (
              <button key={item.href} className="nav-link" onClick={() => go(item.href)}>{item.label}</button>
            ))}
          </nav>
          <button className={`hamburger ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={(e) => { e.preventDefault(); go(item.href); }}>{item.label}</a>
        ))}
      </div>
    </>
  );
}
