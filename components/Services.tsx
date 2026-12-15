"use client";
import { useRef } from "react";
import Image from "next/image";
import { services } from "@/lib/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".services .h2", { type: "lines", mask: "lines" });
        gsap.from(split.lines, {
          yPercent: 110,
          stagger: 0.08,
          scrollTrigger: { trigger: ".services .h2", start: "top 85%" },
        });

        const cards = gsap.utils.toArray<HTMLElement>(".svc");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          gsap.fromTo(card.querySelector(".svc__img img"), { scale: 1.25 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true },
          });
          if (!next) return;
          const st = { trigger: next, start: "top bottom", end: "top 15%", scrub: true };
          gsap.to(card.querySelector(".svc__inner"), { scale: 0.92, ease: "none", scrollTrigger: st });
          gsap.fromTo(card.querySelector(".svc__shade"), { opacity: 0 }, { opacity: 0.45, ease: "none", scrollTrigger: { ...st } });
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="services section" id="services">
      <div className="container">
        <div className="section-head section-head--split">
          <p className="eyebrow">
            <span className="dot" /> What we do
          </p>
          <h2 className="h2">
            Every detail, <em>designed</em> <br /> and built in-house.
          </h2>
        </div>

        <div className="svc-stack">
          {services.map((s, i) => (
            <article className="svc" key={s.no} style={{ top: `calc(var(--nav-h) + ${i * 18}px)` }}>
              <div className="svc__inner">
                <div className="svc__text">
                  <span className="svc__no">{s.no}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul>
                    {s.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="svc__link">
                    Enquire about this
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                </div>
                <div className="svc__img">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="svc__shade" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
