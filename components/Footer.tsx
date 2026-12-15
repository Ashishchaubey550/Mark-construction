"use client";
import { useRef } from "react";
import Image from "next/image";
import { nav, site, waLink } from "@/lib/site";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer__giant span", {
        yPercent: 100,
        stagger: 0.04,
        ease: "expo.out",
        duration: 1.4,
        scrollTrigger: { trigger: ".footer__giant", start: "top 95%" },
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="footer">
      <div className="container">
        <div className="footer__top">
          <Image src="/images/logo-cream.png" alt={site.name} width={170} height={130} className="footer__logo" />
          <div className="footer__cols">
            <div>
              <h4>Explore</h4>
              {nav.map((n) => (
                <a key={n.href} href={n.href}>{n.label}</a>
              ))}
            </div>
            <div>
              <h4>Contact</h4>
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={waLink()} target="_blank" rel="noopener">WhatsApp</a>
              <a href={`mailto:${site.email}`}>Email us</a>
              <a href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener">Instagram</a>
            </div>
            <div>
              <h4>Studio</h4>
              <p>{site.city}</p>
              <p>Homes &amp; offices across the city</p>
            </div>
          </div>
        </div>
        <p className="footer__giant" aria-hidden="true">
          {"MARK".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.tagline}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
