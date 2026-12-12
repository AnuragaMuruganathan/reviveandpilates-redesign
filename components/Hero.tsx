"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LINKS } from "@/lib/data";
import { Arrow } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINES = [["Reformer", "Pilates,"], ["but", "make", "it"], ["strong."]];
const PEEK_WORD = "strong.";
const STACK = [
  { src: "press-overhead", tilt: -11, x: 0, y: 14 },
  { src: "lunge-weights", tilt: 3, x: 64, y: -6 },
  { src: "ring-lunge", tilt: 14, x: 128, y: 20 },
];
const EASE = [0.23, 1, 0.32, 1] as const;

/* Hero: words arrive out of a blur after the loader, the pink underline
   draws under STRONG, hovering or focusing STRONG blurs everything else and
   fans out a stack of studio photos beside the word, and on scroll-out the
   letters dissolve into thin bars. All motion stays inside this section. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLAnchorElement>(null);
  const [peek, setPeek] = useState<{ x: number; y: number } | null>(null);
  const reduce = useReducedMotion();

  const open = () => {
    const w = word.current?.getBoundingClientRect();
    const s = root.current?.getBoundingClientRect();
    if (!w || !s) return;
    setPeek({ x: w.right - s.left + 18, y: w.top - s.top + w.height / 2 });
  };
  const openFromPointer = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) open();
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>(".hero-h .w");
        const tl = gsap.timeline({ delay: 0.62 });
        tl.fromTo(
          words,
          { autoAlpha: 0, filter: "blur(18px)", yPercent: 18 },
          { autoAlpha: 1, filter: "blur(0px)", yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06, clearProps: "filter" }
        )
          .fromTo(".hero-ul", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, "-=0.7")
          .fromTo(
            ".hero-foot > *",
            { autoAlpha: 0, filter: "blur(10px)", y: 16 },
            { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, clearProps: "filter" },
            "-=1.1"
          );

        // Scroll-out dissolve: letters stretch into bars and thin away.
        gsap.to(".hero-h .c", {
          yPercent: () => gsap.utils.random(-140, 140),
          scaleY: () => gsap.utils.random(1.6, 3.2),
          scaleX: 0.14,
          autoAlpha: 0,
          ease: "none",
          stagger: { each: 0.012, from: "random" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: 0.8 },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="home" ref={root} className={peek ? "sec hero is-peek" : "sec hero"} aria-labelledby="hero-title">
      <div className="ambient" aria-hidden="true">
        <i className="glow g1" />
        <i className="glow g2" />
        <i className="glow g3" />
        <i className="streak s1" />
        <i className="streak s2" />
        <i className="streak s3" />
      </div>

      <div className="hero-inner">
        <h1 id="hero-title" className="hero-h">
          {LINES.map((line, li) => (
            <span className="ln" key={li}>
              {line.map((w) => {
                const chars = w.split("").map((c, ci) => (
                  <span className="c" key={ci}>
                    {c}
                  </span>
                ));
                if (w !== PEEK_WORD) {
                  return (
                    <span className="w" key={w}>
                      {chars}
                    </span>
                  );
                }
                return (
                  <a
                    key={w}
                    ref={word}
                    href="#classes"
                    className="w peek-w"
                    onMouseEnter={openFromPointer}
                    onMouseLeave={() => setPeek(null)}
                    onFocus={open}
                    onBlur={() => setPeek(null)}
                  >
                    {chars}
                    <span className="hero-ul" aria-hidden="true" />
                  </a>
                );
              })}
            </span>
          ))}
        </h1>
        <div className="hero-foot">
          <p className="hero-sub">80+ classes a week · Canggu + Umalas, Bali</p>
          <div className="row">
            <a className="pill pill-pink" href={LINKS.book} target="_blank" rel="noopener">
              Book a class <Arrow />
            </a>
            <a className="pill pill-line" href="#classes">
              Explore classes <Arrow />
            </a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {peek && (
          <div className="peek" style={{ left: peek.x, top: peek.y }} aria-hidden="true">
            {STACK.map((s, i) => (
              <motion.div
                key={s.src}
                className="peek-card"
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translate(0px, 10px) rotate(0deg) scale(0.92)" }}
                animate={{ opacity: 1, transform: `translate(${s.x}px, ${s.y}px) rotate(${s.tilt}deg) scale(1)` }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translate(0px, 10px) rotate(0deg) scale(0.92)" }}
                transition={reduce ? { duration: 0.15 } : { type: "spring", duration: 0.5, bounce: 0.2, delay: i * 0.05 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/${s.src}-sm.webp`} alt="" width={760} height={1013} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
