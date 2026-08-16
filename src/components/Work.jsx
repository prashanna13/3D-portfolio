import { useState } from "react";
import Reveal from "./Reveal.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { PROJECTS } from "../data/projects.js";

export default function Work({ onOpenProject }) {
  const [filter] = useState("All");
  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured && (filter === "All" || p.category === filter));

  return (
    <section id="work" className="work">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">Selected work</div>
              <h2>Development &amp; visual work.</h2>
              <p style={{ marginTop: 10, maxWidth: 52 + "ch", lineHeight: 1.7, color: "var(--ink-dim)" }}>
                Interfaces, storytelling, and visual craft come together here—built in the same creative system as the workstation above.
              </p>
            </div>
          </div>
        </Reveal>

        {featured && (filter === "All" || filter === featured.category) && (
          <Reveal>
            <div className="featured" onClick={() => onOpenProject(featured)} style={{ cursor: "pointer" }}>
              <div className="featured-media"><span className="ph-label">[Project Image]</span></div>
              <div className="featured-body">
                <div className="featured-num">Featured — 01</div>
                <h3>{featured.title}</h3>
                <p>{featured.description}</p>
                <div className="tag-row">{featured.technologies.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="link-row"><span className="inline-link">View Case Study →</span></div>
              </div>
            </div>
          </Reveal>
        )}

        <div className="project-grid">
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} onOpen={onOpenProject} />
          ))}
        </div>
      </div>
    </section>
  );
}
