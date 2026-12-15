"use client";
import { useRef } from "react";
import Image from "next/image";
import { projects } from "@/lib/site";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to(".projects__bar i", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });

        gsap.utils.toArray<HTMLElement>(".proj").forEach((card) => {
          gsap.fromTo(card.querySelector("img"), { xPercent: -7, scale: 1.2 }, {
            xPercent: 7,
            scale: 1.2,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          });
        });
      });

      mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>(".proj").forEach((card) => {
          gsap.from(card, { y: 60, autoAlpha: 0, scrollTrigger: { trigger: card, start: "top 90%" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="projects" id="projects">
      <div ref={track} className="projects__track">
        <div className="projects__intro">
          <p className="eyebrow eyebrow--light">
            <span className="dot" /> Selected work
          </p>
          <h2 className="h2">
            Spaces we&apos;ve <em>brought</em> to life.
          </h2>
          <p className="projects__lede">
            From elegant homes to modern offices — a look at recent kitchens, bedrooms, living rooms and rooftop
            lounges across Hyderabad.
          </p>
          <div className="projects__hint">
            <span>Keep scrolling</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </div>
        </div>

        {projects.map((p, i) => (
          <article className={`proj ${i % 2 ? "proj--low" : ""}`} key={p.title} data-cursor="View">
            <div className="proj__img">
              <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 90vw, 42vw" />
            </div>
            <div className="proj__meta">
              <span className="proj__no">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.type}</p>
              </div>
            </div>
          </article>
        ))}

        <a href="#gallery" className="projects__end">
          <span>See the full gallery</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
      <div className="projects__bar container" aria-hidden="true"><i /></div>
    </section>
  );
}
