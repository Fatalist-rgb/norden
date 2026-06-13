"use client";
import { useEffect } from "react";

/* Rect-poll reveal engine — robust in renderers that throttle rAF /
   never fire IntersectionObserver. Adds .is-in as elements enter view. */
export default function ScrollFx() {
  useEffect(() => {
    document.documentElement.classList.remove("no-js");
    const pending = () => Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"));
    const check = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      for (const el of pending()) {
        const r = el.getBoundingClientRect();
        // reveal anything that has reached the trigger line (incl. already
        // scrolled past) so fast jumps never leave content stuck invisible
        if (r.top < vh * 0.9) el.classList.add("is-in");
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const iv = window.setInterval(check, 280);
    const stop = window.setTimeout(() => window.clearInterval(iv), 7000);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearInterval(iv);
      window.clearTimeout(stop);
    };
  }, []);
  return null;
}
