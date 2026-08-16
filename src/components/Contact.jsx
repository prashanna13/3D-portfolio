import { useState } from "react";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSent(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (result.success) {
        form.reset();
        setSent(true);
      } else {
        setError(result.message || "There was a problem sending your message.");
      }
    } catch (err) {
      setError("Unable to send your message right now. Please try again later.");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="contact-grid">
          <Reveal>
            <div>
              <div className="eyebrow">Contact</div>
              <h2 className="contact-title">Let's create something.</h2>
              <p style={{ color: "var(--ink-dim)", maxWidth: "46ch", lineHeight: 1.8 }}>
                Open to frontend development work, collaborations, and photography projects.
                Reach out below.
              </p>
              <div className="contact-links">
                <div className="contact-link-row"><span className="k">Email</span><a href="mailto:prashana1maharjan3@gmail.com">prashana1maharjan3@gmail.com</a></div>
                <div className="contact-link-row"><span className="k">GitHub</span><a href="https://github.com/prashanna13" target="_blank" rel="noreferrer">github.com/prashanna13</a></div>
                <div className="contact-link-row"><span className="k">LinkedIn</span><a href="https://www.linkedin.com/in/prashanna-maharjan-32443b342" target="_blank" rel="noreferrer">linkedin.com/in/prashanna-maharjan</a></div>
                <div className="contact-link-row"><span className="k">Instagram</span><a href="https://www.instagram.com/_prashanna.maharjan/" target="_blank" rel="noreferrer">@_prashanna.maharjan</a></div>
                <div className="contact-link-row"><span className="k">Linktr</span><a href="https://linktr.ee/Prashanna_Maharjan?utm_source=linktree_profile_share&ltsid=ed657369-9697-412a-9fdc-3e5eee59f19b" target="_blank" rel="noreferrer">linktr.ee/Prashanna_Maharjan</a></div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <form action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit}>
              <input type="hidden" name="access_key" value="75e2f172-f44f-4deb-a1dc-8b70bb013f46" />
              <input type="hidden" name="subject" value="New contact message from portfolio website" />
              <input type="hidden" name="from_name" value="Portfolio Website" />

              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="btn primary">Send Message <span className="arrow">→</span></button>
              {sent && <div className="submit-note">Your message was sent successfully.</div>}
              {error && <div className="submit-note" style={{ color: "#ff8b8b" }}>{error}</div>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
