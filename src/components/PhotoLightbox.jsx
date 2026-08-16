import { useCallback, useEffect, useState } from "react";

export default function PhotoLightbox({ set, onClose }) {
  const open = !!set;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (set) setIndex(set.startIndex || 0);
  }, [set]);

  const total = open ? set.item.images.length : 0;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, next, prev, onClose]);

  if (!open) return <div className="lightbox-backdrop"></div>;

  const img = set.item.images[index];

  return (
    <div className={`lightbox-backdrop ${open ? "open" : ""}`} onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>Close ✕</button>
      {total > 1 && (
        <>
          <button className="lightbox-nav prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo">←</button>
          <button className="lightbox-nav next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo">→</button>
        </>
      )}
      <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <img src={img.full} alt={`${set.item.title} ${index + 1}`} />
      </div>
      <div className="lightbox-meta">
        {set.item.title} — <span className="val">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
      </div>
    </div>
  );
}
