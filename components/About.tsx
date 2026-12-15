"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const pillars = [
  { t: "Quality materials", d: "BWP ply, premium laminates and soft-close hardware as standard — not upgrades." },
  { t: "Timely delivery", d: "Clear schedules agreed up front, and a team that keeps to them." },
  { t: "Concept to keys", d: "Design, construction and finishing under one roof, with one point of contact." },
  { t: "Homes & offices", d: "Residential and commercial spaces, from single rooms to complete builds." },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".about__statement", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".about__statement", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );

        gsap.fromTo(
          ".about__figure",
          { clipPath: "inset(30% 0% 30% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: ".about__figure", start: "top 90%", end: "top 30%", scrub: true },
          },
        );
        gsap.fromTo(
          ".about__figure img",
          { yPercent: -12, scale: 1.2 },
          { yPercent: 12, scale: 1.05, ease: "none", scrollTrigger: { trigger: ".about__figure", start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.fromTo(
          ".about__float",
          { yPercent: 40 },
          { yPercent: -40, ease: "none", scrollTrigger: { trigger: ".about__media", start: "top bottom", end: "bottom top", scrub: true } },
        );

        gsap.from(".pillar", {
          y: 60,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1.2,
          scrollTrigger: { trigger: ".pillars", start: "top 85%" },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="about section" id="about">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">
            <span className="dot" /> About us
          </p>
        </div>

        <p className="about__statement">
          We are a Hyderabad-based firm offering <em>complete construction and interior design</em> for residential and
          commercial spaces. From concept to completion, our team delivers quality work, on time — and spaces that feel
          as good as they look.
        </p>

        <div className="about__grid">
          <div className="about__media">
            <figure className="about__figure">
              <Image src="/images/bedroom-1.jpg" alt="Master bedroom with wardrobe wall and cove ceiling" fill sizes="(max-width: 900px) 100vw, 55vw" />
            </figure>
            <figure className="about__float">
              <Image src="/images/heritage-living.jpg" alt="Heritage-style living room detail" fill sizes="(max-width: 900px) 45vw, 22vw" />
            </figure>
          </div>

          <div className="pillars">
            {pillars.map((p, i) => (
              <div className="pillar" key={p.t}>
                <span className="pillar__no">0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
