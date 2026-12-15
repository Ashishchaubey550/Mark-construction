"use client";
import { useRef, useState } from "react";
import { site, waLink } from "@/lib/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const types = ["Modular kitchen", "Wardrobes", "False ceiling & lighting", "Full home interiors", "Office / commercial", "Construction"];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".contact__title", { type: "lines,words", mask: "lines" });
        gsap.from(split.words, { yPercent: 110, stagger: 0.04, scrollTrigger: { trigger: ".contact__title", start: "top 85%" } });
        gsap.from(".contact__info > *, .form > *", {
          y: 40,
          autoAlpha: 0,
          stagger: 0.06,
          scrollTrigger: { trigger: ".contact__grid", start: "top 80%" },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hi ${site.name}, I'd like to discuss a project.\n`,
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("location") ? `Location: ${f.get("location")}` : "",
      picked.length ? `Interested in: ${picked.join(", ")}` : "",
      f.get("message") ? `\n${f.get("message")}` : "",
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section ref={root} className="contact" id="contact">
      <div className="container">
        <p className="eyebrow eyebrow--light">
          <span className="dot" /> Start a project
        </p>
        <h2 className="contact__title">
          Let&apos;s build something <em>beautiful</em> together.
        </h2>

        <div className="contact__grid">
          <div className="contact__info">
            <p className="contact__lede">
              Tell us a little about your space. We&apos;ll get back to you to arrange a site visit and a
              no-obligation estimate.
            </p>
            <a className="contact__row" href={site.phoneHref}>
              <span>Call</span>
              <strong>{site.phone}</strong>
            </a>
            <a className="contact__row" href={waLink()} target="_blank" rel="noopener">
              <span>WhatsApp</span>
              <strong>Chat with us</strong>
            </a>
            <a className="contact__row" href={`mailto:${site.email}`}>
              <span>Email</span>
              <strong className="contact__email">{site.email}</strong>
            </a>
            <a className="contact__row" href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener">
              <span>Instagram</span>
              <strong className="contact__email">@{site.instagram}</strong>
            </a>
            <div className="contact__row">
              <span>Studio</span>
              <strong>{site.city}</strong>
            </div>
          </div>

          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <input id="name" name="name" required autoComplete="name" placeholder=" " />
              <label htmlFor="name">Your name</label>
            </div>
            <div className="field">
              <input id="phone" name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\s-]{10,}" placeholder=" " />
              <label htmlFor="phone">Phone number</label>
            </div>
            <div className="field">
              <input id="location" name="location" autoComplete="address-level2" placeholder=" " />
              <label htmlFor="location">Area / locality (optional)</label>
            </div>
            <fieldset className="chips">
              <legend>I&apos;m interested in</legend>
              {types.map((t) => (
                <button type="button" key={t} className={picked.includes(t) ? "is-on" : ""} aria-pressed={picked.includes(t)} onClick={() => toggle(t)}>
                  {t}
                </button>
              ))}
            </fieldset>
            <div className="field">
              <textarea id="message" name="message" rows={3} placeholder=" " />
              <label htmlFor="message">Tell us about the project (optional)</label>
            </div>
            <button className="btn btn--light form__submit" type="submit">
              <span>{sent ? "Opened WhatsApp — send it there" : "Send enquiry on WhatsApp"}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
