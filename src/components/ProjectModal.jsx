import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  const open = !!project;
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={`modal-backdrop ${open ? "open" : ""}`} onClick={onClose}>
      {open && (
        <>
          <button className="modal-close" onClick={onClose}>Close ✕</button>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-media"><span className="ph-label">[Project Image]</span></div>
            <div className="modal-body">
              <div className="modal-cat">{project.category} · {project.year}</div>
              <h3>{project.title}</h3>
              <p className="desc">{project.description}</p>

              <div className="modal-meta">
                <div><div className="k">Role</div><div className="v">{project.role}</div></div>
                <div><div className="k">Technologies</div><div className="v">{project.technologies.join(", ")}</div></div>
              </div>

              {project.features && project.features.length > 0 && (
                <>
                  <div className="eyebrow" style={{ marginBottom: 14 }}>Features</div>
                  <ul style={{ color: "var(--ink-dim)", fontSize: 14, lineHeight: 1.9, paddingLeft: 18, margin: "0 0 10px" }}>
                    {project.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </>
              )}

              <div className="modal-links">
                {project.github && <a className="inline-link" href={project.github} target="_blank" rel="noreferrer">GitHub →</a>}
                {project.live && <a className="inline-link" href={project.live} target="_blank" rel="noreferrer">Live Demo →</a>}
                {!project.github && !project.live && <span className="submit-note">Links to be added.</span>}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
