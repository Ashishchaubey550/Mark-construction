"use client";
import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/site";
import { gsap } from "@/lib/gsap";

/** Floating WhatsApp button + desktop cursor label + scroll progress line. */
export default function Extras() {
  const cursor = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLAnchorElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      fab.current?.classList.toggle("is-on", window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || !cursor.current) return () => window.removeEventListener("scroll", onScroll);

    const xTo = gsap.quickTo(cursor.current, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(cursor.current, "y", { duration: 0.5, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(t?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <div ref={cursor} className={`cursor ${label ? "is-on" : ""}`} aria-hidden="true">
        <span>{label}</span>
      </div>
      <a ref={fab} className="wa-fab" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.12.56 4.18 1.62 6L4 29l8.25-1.6a12.1 12.1 0 0 0 3.79.6C22.68 28 28 22.64 28 16.03 28 9.42 22.68 3 16.04 3Zm0 22.9c-1.2 0-2.38-.2-3.5-.6l-.25-.09-4.9.95.98-4.73-.17-.27a9.9 9.9 0 0 1-1.6-5.2c0-5.46 4.45-9.9 9.44-9.9 5.48 0 9.86 4.44 9.86 9.97 0 5.42-4.4 9.87-9.86 9.87Zm5.42-7.4c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15-.2.3-.77.95-.94 1.15-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.6-.92-2.2-.24-.57-.48-.5-.67-.5h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.48.71.3 1.27.49 1.7.63.72.22 1.37.19 1.88.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Z" />
        </svg>
      </a>
    </>
  );
}
