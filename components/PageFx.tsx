"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Scroll motion for the single page. Transform, opacity, filter and
   clip-path only; every effect stays inside its own clipped section and
   nothing is pinned. The hero and the class wall run their own motion.
   - [data-blur]  heading/copy arrives out of a blur, once
   - [data-read]  statement words sharpen one by one as it scrolls into view
   - [data-float] photo cards drift past at different depths
   - [data-fly]   pricing cards fall in from depth, once
   - [data-wipe]  studio panels wipe up from the bottom, once */
export default function PageFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const blur = gsap.utils.toArray<HTMLElement>("[data-blur]");
      gsap.set(blur, { autoAlpha: 0, filter: "blur(14px)", y: 18 });
      ScrollTrigger.batch(blur, {
        start: "top bottom",
        once: true,
        onEnter: (b) =>
          gsap.to(b, { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: 1, ease: "expo.out", stagger: 0.08, clearProps: "filter" }),
      });

      gsap.utils.toArray<HTMLElement>("[data-read]").forEach((p) => {
        gsap.fromTo(
          p.querySelectorAll(".sw"),
          { opacity: 0.12, filter: "blur(8px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: p.closest("section"), start: "top 80%", end: "top 10%", scrub: 0.6 },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((f) => {
        const dir = Number(f.dataset.float) || 1;
        gsap.fromTo(
          f,
          { yPercent: 8, rotation: dir * -6 },
          {
            yPercent: -8,
            rotation: dir * 4,
            ease: "none",
            scrollTrigger: { trigger: f.closest("section"), start: "top bottom", end: "bottom top", scrub: 0.8 },
          }
        );
      });

      const fly = gsap.utils.toArray<HTMLElement>("[data-fly]");
      if (fly.length) {
        gsap.fromTo(
          fly,
          { autoAlpha: 0, z: -700, rotationX: 38, yPercent: 24, filter: "blur(12px)" },
          {
            autoAlpha: 1,
            z: 0,
            rotationX: 0,
            yPercent: 0,
            filter: "blur(0px)",
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.12,
            clearProps: "filter,transform",
            scrollTrigger: { trigger: fly[0].parentElement, start: "top 78%", once: true },
          }
        );
      }

      const wipe = gsap.utils.toArray<HTMLElement>("[data-wipe]");
      if (wipe.length) {
        gsap.fromTo(
          wipe,
          { clipPath: "inset(100% 0% 0% 0% round 10px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 10px)",
            duration: 1.2,
            ease: "expo.inOut",
            stagger: 0.1,
            clearProps: "clipPath",
            scrollTrigger: { trigger: wipe[0].parentElement, start: "top 80%", once: true },
          }
        );
        gsap.fromTo(
          wipe.map((w) => w.querySelector(".studio-bg")).filter(Boolean),
          { scale: 1.2 },
          { scale: 1, duration: 1.8, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: wipe[0].parentElement, start: "top 80%", once: true } }
        );
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 800);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      mm.revert();
    };
  });

  return null;
}
