import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const dot = dotRef.current;
    if (!dot) return;
    const move = (e) => {
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
    };
    const grow = () => dot.classList.add("grow");
    const shrink = () => dot.classList.remove("grow");
    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, .project-card, .pg-item").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });
    return () => window.removeEventListener("mousemove", move);
  });

  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return null;
  return <div className="cursor-dot" ref={dotRef}></div>;
}
