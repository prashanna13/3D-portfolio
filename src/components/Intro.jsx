import Reveal from "./Reveal.jsx";

export default function Intro() {
  return (
    <section className="intro">
      <div className="wrap">
        <Reveal>
          <div className="intro-grid">
            <div className="eyebrow-wrap">
              <div className="eyebrow">Two ways of seeing</div>
              <h2 className="intro-title">Photography.<br />Code.</h2>
            </div>
            <p className="intro-body">
              A camera and a codebase ask the same question: <strong>what deserves the frame?</strong>
              Photography taught me to notice — light, timing, composition. Frontend development
              taught me to build that noticing into something people can use. This site sits
              between the two: scroll down, and a camera becomes the thread connecting them.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
