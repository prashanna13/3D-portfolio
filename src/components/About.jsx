import Reveal from "./Reveal.jsx";
import { SKILLS } from "../data/site.js";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <div className="about-grid">
          <Reveal>
            <div className="about-portrait">
              <img
                src={`${import.meta.env.BASE_URL}my-portrait.png`}
                alt="Prashanna Maharjan"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-copy">
              <div className="eyebrow">About</div>
              <h2 style={{ marginTop: 14 }}>
                A BCS student who splits time between a lens and a codebase.
              </h2>
              <p>
                I'm a BCS graduate with hands-on experience in frontend
                development, UI/UX design, photography, videography and creative
                digital work. I like projects where those disciplines overlap
                building an interface that has to look and feel considered, or
                documenting something worth remembering.
              </p>
              <p>
                Outside of coursework, I'm usually either shaping a UI in Figma
                and React, or out shooting — street, travel, portrait and night
                photography, shot on Nikon equipment.
              </p>
              <div className="skill-cards">
                {SKILLS.map((s) => (
                  <div className="skill-card" key={s.num}>
                    <div className="skill-num">{s.num}</div>
                    <div className="skill-title">{s.title}</div>
                    <ul className="skill-list">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
