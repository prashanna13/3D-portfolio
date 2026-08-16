import { useRef } from "react";
import Reveal from "./Reveal.jsx";
import { prefersReducedMotion } from "../utils/motion.js";

export default function ProjectCard({ project, index, onOpen }) {
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    if (prefersReducedMotion()) return;
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(0)`;
  };
  const onMouseLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = "perspective(800px) rotateY(0) rotateX(0)";
  };

  return (
    <Reveal>
      <div
        className="project-card"
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onClick={() => onOpen(project)}
      >
        <div className="pc-top">
          <span className="pc-num">{String(index + 1).padStart(2, "0")}</span>
          <span className="pc-arrow">↗</span>
        </div>
        <div>
          <h3 className="pc-title">{project.title}</h3>
          <div className="pc-cat">{project.category} · {project.year}</div>
        </div>
      </div>
    </Reveal>
  );
}
