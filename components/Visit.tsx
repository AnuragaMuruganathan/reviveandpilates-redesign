"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LINKS, STUDIOS } from "@/lib/data";
import Pic from "./Pic";
import { Arrow } from "./ui";

const PHOTO: Record<string, { img: string; pos: string; line: string }> = {
  canggu: { img: "studio-wide", pos: "center 40%", line: "Tanah Barak, the same road as Shady Shack" },
  umalas: { img: "class-lunge", pos: "center 30%", line: "Jl. Bumbak, Kerobokan Kelod" },
};
const THUMB: Record<string, string> = { canggu: "coach", umalas: "group-lunge" };
const EASE = [0.23, 1, 0.32, 1] as const;

/* Studio switcher: the photo panel blur-crossfades between the two studios
   and the details re-enter word-soft, as in the hero. Only the chosen
   studio's details are in the page at a time. */
export default function Visit() {
  const [key, setKey] = useState<string>(STUDIOS[0].key);
  const reduce = useReducedMotion();
  const s = STUDIOS.find((x) => x.key === key) ?? STUDIOS[0];
  const p = PHOTO[s.key];

  const enter = reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(14px)", transform: "scale(1.06)" };
  const shown = reduce ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", transform: "scale(1)" };
  const textIn = reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(8px)", transform: "translateY(10px)" };
  const textShown = reduce ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" };

  return (
    <section id="visit" className="sec visit-sec" aria-labelledby="visit-title">
      <div className="ambient ambient-soft" aria-hidden="true">
        <i className="glow g1" />
      </div>
      <div className="visit">
        <div className="v-photo" data-wipe>
          <AnimatePresence initial={false}>
            <motion.div
              key={s.key}
              className="v-photo-layer"
              initial={enter}
              animate={shown}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0.2 : 0.9, ease: EASE }}
            >
              <Pic name={p.img} alt={`The ${s.name} studio`} sizes="(min-width: 1024px) 60vw, 100vw" pos={p.pos} className="studio-bg" />
            </motion.div>
          </AnimatePresence>
          <div className="v-caption">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={s.key} initial={textIn} animate={textShown} exit={textIn} transition={{ duration: 0.35, ease: EASE }}>
                <p className="v-name">{s.name}</p>
                <p className="v-line">{p.line}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="v-panel" data-wipe>
          <h2 id="visit-title" className="h-xl">
            Find your <span className="pk">studio</span>
          </h2>

          <div className="v-pick" role="group" aria-label="Choose a studio">
            {STUDIOS.map((x) => (
              <button
                key={x.key}
                type="button"
                className={x.key === key ? "v-opt is-on" : "v-opt"}
                aria-pressed={x.key === key}
                onClick={() => setKey(x.key)}
              >
                <Pic name={THUMB[x.key]} alt="" sizes="(min-width: 1024px) 18vw, 50vw" pos="center 35%" className="v-opt-img" />
                {x.key === key && <motion.span layoutId="v-ring" className="v-ring" transition={{ type: "spring", duration: 0.45, bounce: 0.15 }} />}
                <span className="v-opt-txt">{x.name}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.key}
              className="v-details"
              initial={textIn}
              animate={textShown}
              exit={textIn}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p className="v-addr">
                {s.address[0]}
                <br />
                {s.address[1]}
              </p>
              <dl className="v-hours">
                {s.hours.map(([d, h]) => (
                  <div key={d}>
                    <dt>{d}</dt>
                    <span className="lead" aria-hidden="true" />
                    <dd>{h}</dd>
                  </div>
                ))}
              </dl>
              <div className="v-actions">
                <a className="pill pill-pink" href={LINKS.book} target="_blank" rel="noopener">
                  Book a class <Arrow />
                </a>
                <a className="pill pill-line" href={s.map} target="_blank" rel="noopener">
                  Directions <Arrow />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="v-foot">
            <a href={LINKS.whatsapp} target="_blank" rel="noopener" className="v-link">
              Questions? WhatsApp us <Arrow />
            </a>
            <a href={LINKS.email} className="v-link">
              {LINKS.emailText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
