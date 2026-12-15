"use client";
import { useRef } from "react";
import Image from "next/image";
import { steps as process } from "@/lib/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>(".step");
      const frames = gsap.utils.toArray<HTMLElement>(".process__frame");
      const counter = root.current!.querySelector<HTMLElement>(".process__count b")!;

      const setActive = (i: number) => {
        steps.forEach((s, j) => s.classList.toggle("is-active", j === i));
        counter.textContent = `0${i + 1}`;
      };

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        frames.forEach((f, i) => {
          if (i === 0) return;
          gsap.fromTo(f, { clipPath: "inset(100% 0% 0% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: steps[i], start: "top 85%", end: "top 45%", scrub: true },
          });
          gsap.fromTo(f.querySelector("img"), { scale: 1.3 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: steps[i], start: "top 85%", end: "top 25%", scrub: true },
          });
        });
      });

      steps.forEach((s, i) =>
        ScrollTrigger.create({
          trigger: s,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
      setActive(0);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="process section" id="process">
      <div className="container process__grid">
        <div className="process__sticky">
          <div className="process__frames">
            {process.map((p, i) => (
              <figure className="process__frame" key={p.no} style={{ zIndex: i + 1 }}>
                <Image src={p.image} alt={`${p.title} stage`} fill sizes="(max-width: 900px) 100vw, 45vw" />
              </figure>
            ))}
            <div className="process__count">
              <b>01</b> / 0{process.length}
            </div>
          </div>
        </div>

        <div className="process__steps">
          <p className="eyebrow">
            <span className="dot" /> How we work
          </p>
          <h2 className="h2">
            A calm, clear path <br /> from <em>idea</em> to keys.
          </h2>
          {process.map((p) => (
            <div className="step" key={p.no}>
              <span className="step__no">{p.no}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
              <figure className="step__img">
                <Image src={p.image} alt="" fill sizes="100vw" />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
