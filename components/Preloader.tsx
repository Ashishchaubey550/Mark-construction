"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, READY_EVENT } from "@/lib/gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const done = () => {
        document.documentElement.dataset.ready = "true";
        window.dispatchEvent(new Event(READY_EVENT));
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(root.current, { display: "none" });
        done();
        return;
      }
      window.scrollTo(0, 0);
      const count = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>(".pre__num")!;
      gsap
        .timeline({ defaults: { ease: "expo.inOut" } })
        .from(".pre__mark", { yPercent: 110, duration: 1.1, ease: "expo.out" })
        .from(".pre__word", { yPercent: 110, stagger: 0.08, duration: 1, ease: "expo.out" }, 0.2)
        .to(count, {
          v: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => (num.textContent = String(Math.round(count.v)).padStart(3, "0")),
        }, 0)
        .to(".pre__bar i", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
        .to(".pre__inner", { yPercent: -30, autoAlpha: 0, duration: 0.8, ease: "power3.in" }, "+=0.15")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1 }, "-=0.35")
        .add(done, "-=0.75")
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pre" aria-hidden="true">
      <div className="pre__inner">
        <div className="pre__mask">
          <Image className="pre__mark" src="/images/mark-cream.png" alt="" width={86} height={77} priority />
        </div>
        <p className="pre__title">
          {["Mark", "Construction", "&", "Interiors"].map((w) => (
            <span key={w} className="pre__mask">
              <span className="pre__word">{w}</span>
            </span>
          ))}
        </p>
        <div className="pre__foot">
          <span className="pre__bar"><i /></span>
          <span className="pre__num">000</span>
        </div>
      </div>
    </div>
  );
}
