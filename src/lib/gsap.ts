"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Draggable } from "gsap/Draggable";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, MotionPathPlugin, InertiaPlugin, Draggable, CustomEase, Flip);
  CustomEase.create("koi", "0.22,1,0.36,1");
  CustomEase.create("stamp", "M0,0 C0.14,0 0.24,1.22 0.42,1.08 0.56,0.97 0.7,1 1,1");
  gsap.config({ force3D: true, nullTargetWarn: false });
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
  });
  gsap.ticker.lagSmoothing(500, 33);
  registered = true;
}

export { gsap, ScrollTrigger, SplitText, Draggable, Flip, useGSAP };

type LenisLike = { scrollTo: (t: number | HTMLElement, o?: { immediate?: boolean; offset?: number }) => void; stop: () => void; start: () => void };
let lenisRef: LenisLike | null = null;
export const setLenis = (l: LenisLike | null) => { lenisRef = l; };
export const getLenis = () => lenisRef;

export function scrollToTop() {
  if (lenisRef) lenisRef.scrollTo(0, { immediate: true });
  window.scrollTo(0, 0);
}

/** Retorna true em telas touch (celular/tablet) para ajustar scrub à inércia nativa. */
export function isTouchDevice() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}

/** Animações sempre ativas em todos os dispositivos. */
export function motionAllowed() {
  return true;
}
