"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
}

export const EASE = "expo.out";
export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Fired by the preloader once the intro curtain has lifted. */
export const READY_EVENT = "mc:ready";
export const isReady = () =>
  typeof document !== "undefined" && document.documentElement.dataset.ready === "true";
