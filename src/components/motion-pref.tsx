"use client";

/** Animações sempre ligadas em todos os dispositivos. */
export function useMotionEnabled() {
  return true;
}

/** Resolve quando o preloader terminar (ou imediatamente se já terminou). */
export function onReady(cb: () => void) {
  if (typeof document !== "undefined" && document.documentElement.dataset.preloader === "done") {
    cb();
    return () => {};
  }
  window.addEventListener("koi:ready", cb, { once: true });
  return () => window.removeEventListener("koi:ready", cb);
}
