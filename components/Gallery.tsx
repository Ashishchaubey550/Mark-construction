"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gallery } from "@/lib/site";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".gal__item").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 92%" },
          });
          gsap.from(el.querySelector("img"), { scale: 1.3, duration: 1.8, clearProps: "transform", scrollTrigger: { trigger: el, start: "top 92%" } });
        });
      });
    },
    { scope: root },
  );

  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (idx === null) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [idx, close, step]);

  return (
    <section ref={root} className="gallery section" id="gallery">
      <div className="container">
        <div className="section-head section-head--split">
          <p className="eyebrow">
            <span className="dot" /> Gallery
          </p>
          <h2 className="h2">
            Details that <em>make</em> a home.
          </h2>
        </div>
        <div className="gal">
          {gallery.map((g, i) => (
            <button
              className="gal__item"
              key={g.src}
              onClick={() => setIdx(i)}
              data-cursor="Open"
              style={{ aspectRatio: `${g.w} / ${g.h}` }}
              aria-label={`Open image: ${g.alt}`}
            >
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            </button>
          ))}
        </div>
      </div>

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={close}>
          <div className="lightbox__img" onClick={(e) => e.stopPropagation()}>
            <Image key={gallery[idx].src} src={gallery[idx].src} alt={gallery[idx].alt} fill sizes="90vw" quality={90} />
          </div>
          <p className="lightbox__cap">
            {gallery[idx].alt} <span>{idx + 1} / {gallery.length}</span>
          </p>
          <button className="lightbox__btn lightbox__btn--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image">←</button>
          <button className="lightbox__btn lightbox__btn--next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image">→</button>
          <button className="lightbox__close" onClick={close} aria-label="Close" autoFocus>Close ✕</button>
        </div>
      )}
    </section>
  );
}
