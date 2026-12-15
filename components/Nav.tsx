"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { nav, site, waLink } from "@/lib/site";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last + 2);
      if (y < last - 2 || y < 300) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(menu.current, { visibility: "visible" })
        .fromTo(menu.current, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 1 })
        .from(".menu__link", { yPercent: 120, stagger: 0.06, duration: 0.9, ease: "expo.out" }, 0.35)
        .from(".menu__foot > *", { autoAlpha: 0, y: 20, stagger: 0.05, duration: 0.6, ease: "power2.out" }, 0.6);
    },
    { scope: menu },
  );

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      tl.current.timeScale(1).play();
      window.__lenis?.stop();
    } else {
      tl.current.timeScale(1.6).reverse();
      window.__lenis?.start();
    }
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
        <a href="#top" className="nav__brand" aria-label={`${site.name} – home`} onClick={() => setOpen(false)}>
          <Image src="/images/mark-cream.png" alt="" width={34} height={30} className="nav__mark nav__mark--light" priority />
          <Image src="/images/mark-green.png" alt="" width={34} height={30} className="nav__mark nav__mark--dark" priority />
          <span className="nav__name">
            Mark<em>Construction &amp; Interiors</em>
          </span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="link-roll">
              <span data-text={n.label}>{n.label}</span>
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--small nav__cta">
          <span>Get a quote</span>
        </a>
        <button
          className="nav__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <i />
          <i />
        </button>
      </header>

      <div ref={menu} className="menu" aria-hidden={!open}>
        <nav className="menu__nav">
          {nav.map((n, i) => (
            <div key={n.href} className="mask">
              <a href={n.href} className="menu__link" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                <sup>0{i + 1}</sup>
                {n.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={site.phoneHref} tabIndex={open ? 0 : -1}>{site.phone}</a>
          <a href={waLink()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>WhatsApp</a>
          <a href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>Instagram</a>
        </div>
      </div>
    </>
  );
}
