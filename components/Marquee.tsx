"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const items = ["Modular Kitchens", "Wardrobes", "False Ceilings", "Lighting", "Turnkey Interiors", "Construction"];

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = root.current!.querySelector(".marquee__track")!;
      const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 38, repeat: -1 });
      // start far into the loop so it can also run backwards without hitting time 0
      loop.totalTime(loop.duration() * 500);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        loop.pause();
        return;
      }
      // speed up with scroll velocity and follow the scroll direction
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
          gsap.to(loop, {
            timeScale: self.direction * boost,
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, { timeScale: self.direction, duration: 1.4, ease: "power2.out" });
            },
          });
        },
      });
    },
    { scope: root },
  );

  const row = (
    <div className="marquee__row">
      {items.map((t) => (
        <span key={t}>
          {t}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className="marquee" aria-label="Our services">
      <div className="marquee__track">
        {row}
        <div aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}
