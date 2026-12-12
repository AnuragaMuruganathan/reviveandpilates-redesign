"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FORMATS, LINKS, REVIEWS } from "@/lib/data";
import { Plus } from "./ui";

gsap.registerPlugin(ScrollTrigger);

type Card =
  | { kind: "format"; name: string; line: string; img: string }
  | { kind: "review"; name: string; text: string }
  | { kind: "photo"; img: string; alt: string };

const PHOTOS: Card[] = [
  { kind: "photo", img: "team-portrait", alt: "Revive + Pilates instructors" },
  { kind: "photo", img: "coach", alt: "Instructor coaching a member" },
  { kind: "photo", img: "adjust", alt: "Instructor adjusting a member's form" },
  { kind: "photo", img: "ball", alt: "Member holding a Pilates ball" },
  { kind: "photo", img: "row", alt: "Members rowing on the Reformers" },
  { kind: "photo", img: "straps", alt: "Members working with straps" },
  { kind: "photo", img: "group-neon", alt: "Class under the R+P neon" },
];

const shortQuote = (t: string) => {
  const first = t.split(/(?<=[.!?])\s/)[0];
  return first.length > 92 ? `${first.slice(0, 88).trimEnd()}…` : first;
};

// Two rows, eleven columns, photo and text cards interleaved.
function buildCards(): Card[][] {
  const formats: Card[] = FORMATS.map((f) => ({ kind: "format", name: f.name, line: f.line, img: f.img }));
  const reviews: Card[] = REVIEWS.map((r) => ({ kind: "review", name: r.name, text: shortQuote(r.text) }));
  const top: Card[] = [];
  const bottom: Card[] = [];
  const pool = [...formats];
  const extra = [...reviews, ...PHOTOS];
  for (let i = 0; i < 11; i++) {
    const a = i % 2 === 0 ? pool.shift() ?? extra.shift()! : extra.shift() ?? pool.shift()!;
    const b = i % 2 === 0 ? extra.shift() ?? pool.shift()! : pool.shift() ?? extra.shift()!;
    top.push(a);
    bottom.push(b);
  }
  return [top, bottom];
}
const ROWS = buildCards();
const COLS = ROWS[0].length;

/* A concave wall of cards, seen from inside a large cylinder. Scrolling past
   the section turns it a little; dragging (mouse, touch or trackpad sideways)
   turns it further with inertia; tabbing to a card turns it to the centre.
   Cards away from the centre soften with depth blur. Cards fly in from deep
   space the first time the wall is seen. Nothing is pinned. */
export default function Wall() {
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sec.current!;
    const st = stage.current!;
    const rg = ring.current!;
    const cards = Array.from(rg.querySelectorAll<HTMLElement>(".wc"));
    const faces = cards.map((c) => c.querySelector<HTMLElement>(".wc-face")!);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let R = 1200;
    let step = 12;
    let limit = 40;
    let hideAt = 55;
    let scrollRot = 0;
    let dragRot = 0;
    let cur = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let visible = false;
    const lastBlur = new Array(cards.length).fill(-1);

    const layout = () => {
      const w = st.clientWidth;
      const h = st.clientHeight;
      const small = w < 700;
      const cardH = small ? Math.min(h * 0.47, w * 0.72) : Math.min(h * 0.56, 480);
      const cardW = cardH * 0.8;
      const gap = 6;
      R = Math.max(cardW * (small ? 4.2 : 5.4), 700);
      const depth = R * 0.28;
      step = ((cardW + gap) / R) * (180 / Math.PI);
      limit = Math.max(0, ((COLS - 1) / 2) * step - (small ? 6 : 18));
      hideAt = small ? 42 : 55;
      st.style.perspective = `${Math.round(R * 0.78)}px`;
      rg.style.setProperty("--R", `${R}px`);
      rg.style.setProperty("--d", `${R - depth}px`);
      cards.forEach((c) => {
        const col = Number(c.dataset.col);
        const row = Number(c.dataset.row);
        // rotateY(+) swings a card to the left, so the first column gets the largest angle
        const theta = ((COLS - 1) / 2 - col) * step;
        c.dataset.theta = String(theta);
        c.style.width = `${cardW}px`;
        c.style.height = `${cardH}px`;
        c.style.transform = `rotateY(${theta}deg) translateZ(${-R}px) translate(-50%, ${row === 0 ? `calc(-100% - ${gap / 2}px)` : `${gap / 2}px`})`;
      });
    };

    const render = () => {
      const target = Math.max(-limit, Math.min(limit, scrollRot + dragRot));
      if (!dragging) {
        dragRot += vel;
        vel *= 0.92;
        if (Math.abs(vel) < 0.001) vel = 0;
        // keep the drag offset inside the wall's ends
        if (scrollRot + dragRot > limit) dragRot = limit - scrollRot;
        if (scrollRot + dragRot < -limit) dragRot = -limit - scrollRot;
      }
      cur += (target - cur) * (reduce ? 1 : 0.09);
      rg.style.transform = `translateZ(var(--d)) rotateY(${cur.toFixed(3)}deg)`;
      cards.forEach((c, i) => {
        const a = Math.abs(Number(c.dataset.theta) + cur);
        // past the wall's visible arc a card would swing behind the viewer
        const far = a > hideAt;
        if (far !== (c.dataset.far === "1")) {
          c.dataset.far = far ? "1" : "0";
          c.style.visibility = far ? "hidden" : "";
        }
        const blur = a < 13 ? 0 : Math.min(7, (a - 13) * 0.32);
        const b = Math.round(blur * 4) / 4;
        if (b !== lastBlur[i]) {
          lastBlur[i] = b;
          faces[i].style.filter = b ? `blur(${b}px) brightness(${1 - b * 0.06})` : "";
        }
      });
    };

    layout();
    render();
    const ro = new ResizeObserver(() => {
      layout();
      lastBlur.fill(-1);
      render();
    });
    ro.observe(st);

    const tick = () => {
      if (visible) render();
    };
    gsap.ticker.add(tick);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(section);

    // Scroll turns the wall gently as the section passes through the screen.
    const trig = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        scrollRot = gsap.utils.interpolate(-limit * 0.35, limit * 0.35, self.progress);
      },
    });

    // First sight: cards arrive from deep space, then settle.
    let intro: gsap.core.Tween | undefined;
    if (!reduce) {
      const ins = rg.querySelectorAll<HTMLElement>(".wc-in");
      gsap.set(ins, {
        z: () => gsap.utils.random(-2600, -1200),
        rotationY: () => gsap.utils.random(-60, 60),
        rotationX: () => gsap.utils.random(-40, 40),
        autoAlpha: 0,
      });
      intro = gsap.to(ins, {
        z: 0,
        rotationY: 0,
        rotationX: 0,
        autoAlpha: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: { amount: 0.35, from: "random" },
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      });
    }

    // Drag to turn: pointer for mouse/pen/touch, sideways wheel for trackpads.
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      vel = 0;
      st.classList.add("is-drag");
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const d = -(dx / st.clientWidth) * 48;
      dragRot += d;
      vel = d;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      st.classList.remove("is-drag");
    };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      dragRot += (e.deltaX / st.clientWidth) * 40;
    };
    // Tabbing to a card turns it to the centre.
    const focus = (e: FocusEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>(".wc");
      if (!c) return;
      dragRot = -Number(c.dataset.theta) - scrollRot;
      vel = 0;
    };
    // A drag should not also count as a click on a card link.
    let downX = 0;
    const pdown = (e: PointerEvent) => (downX = e.clientX);
    const click = (e: MouseEvent) => {
      if (Math.abs(e.clientX - downX) > 6) e.preventDefault();
    };

    st.addEventListener("pointerdown", down);
    st.addEventListener("pointerdown", pdown, true);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    st.addEventListener("wheel", wheel, { passive: false });
    st.addEventListener("focusin", focus);
    st.addEventListener("click", click, true);
    if (!fine) st.classList.add("is-touch");

    return () => {
      ro.disconnect();
      io.disconnect();
      gsap.ticker.remove(tick);
      trig.kill();
      intro?.scrollTrigger?.kill();
      intro?.kill();
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointerdown", pdown, true);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      st.removeEventListener("wheel", wheel);
      st.removeEventListener("focusin", focus);
      st.removeEventListener("click", click, true);
    };
  }, []);

  return (
    <section id="classes" ref={sec} className="sec frame wall-sec" aria-labelledby="classes-title">
      <div className="wall-head">
        <h2 id="classes-title" className="h-xl" data-blur>
          Eight ways to <span className="pk">reform</span>
        </h2>
        <p className="wall-hint" aria-hidden="true">
          <span className="hint-arrows">←→</span> Drag to explore
        </p>
      </div>
      <div className="wall-stage" ref={stage}>
        <div className="wall-ring" ref={ring}>
          {ROWS.map((row, ri) =>
            row.map((c, ci) => (
              <div className="wc" data-row={ri} data-col={ci} key={`${ri}-${ci}`}>
                <div className="wc-in">
                  {c.kind === "format" && (
                    <a className="wc-face wc-format" href={LINKS.book} target="_blank" rel="noopener" draggable={false}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/images/${c.img}-sm.webp`} alt="" width={760} height={1013} loading="lazy" draggable={false} />
                      <span className="wc-txt">
                        <span className="wc-name">{c.name}</span>
                        <span className="wc-line">{c.line}</span>
                      </span>
                    </a>
                  )}
                  {c.kind === "review" && (
                    <figure className="wc-face wc-review">
                      <blockquote>{c.text}</blockquote>
                      <figcaption>
                        <Plus /> {c.name}
                      </figcaption>
                    </figure>
                  )}
                  {c.kind === "photo" && (
                    <div className="wc-face wc-photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/images/${c.img}-sm.webp`} alt={c.alt} width={760} height={1013} loading="lazy" draggable={false} />
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
