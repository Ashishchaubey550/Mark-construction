"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, SplitText, useGSAP, READY_EVENT, isReady } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".hero__title", { type: "lines,words", mask: "lines", linesClass: "line" });

        const intro = gsap
          .timeline({ paused: true })
          .fromTo(".hero__media", { clipPath: "inset(12% 8% 12% 8% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.8, ease: "expo.inOut" })
          .fromTo(".hero__img", { scale: 1.35 }, { scale: 1.08, duration: 2.4, ease: "expo.out" }, 0)
          .from(split.words, { yPercent: 115, duration: 1.4, stagger: 0.05 }, 0.75)
          .from(".hero__eyebrow, .hero__sub, .hero__ctas > *, .hero__meta > *", { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1.1 }, 1.1);

        const play = () => intro.play();
        if (isReady()) play();
        else window.addEventListener(READY_EVENT, play, { once: true });

        gsap.to(".hero__img", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero__content", {
          yPercent: -30,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
        });

        return () => {
          window.removeEventListener(READY_EVENT, play);
          split.revert();
        };
      });
      ScrollTrigger.refresh();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero" id="top">
      <div className="hero__media">
        <Image
          className="hero__img"
          src="/images/terrace-2.jpg"
          alt="Warm-lit rooftop lounge designed by Mark Construction and Interiors"
          fill
          priority
          quality={90}
          sizes="100vw"
        />
        <div className="hero__shade" />
      </div>

      <div className="hero__content container">
        <p className="eyebrow hero__eyebrow">Construction &amp; Interiors — Hyderabad</p>
        <h1 className="hero__title">
          Crafting spaces <br />
          that <em>inspire.</em>
        </h1>
        <p className="hero__sub">
          Complete construction and interior design for homes and commercial spaces — from the first sketch to the
          day we hand you the keys.
        </p>
        <div className="hero__ctas">
          <a href="#contact" className="btn btn--light">
            <span>Start your project</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a href="#projects" className="btn btn--ghost">
            <span>View our work</span>
          </a>
        </div>
      </div>

      <div className="hero__meta container">
        <span>Modular Kitchens</span>
        <span>False Ceilings</span>
        <span>Turnkey Interiors</span>
        <span className="hero__scroll">
          Scroll <i />
        </span>
      </div>
    </section>
  );
}
