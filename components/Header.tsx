"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LINKS, NAV } from "@/lib/data";

/* Non-sticky header for the single page: logo, four section anchors and the
   booking pill. On small screens the anchors move into a full-screen menu. */
export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header" id="site-header">
      <a href="#top" className="brand" aria-label="Revive + Pilates, back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/revive-pilates-white.png" alt="Revive + Pilates" width={606} height={360} />
      </a>
      <nav className="nav" aria-label="Main">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="nav-link">
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
      <a className="pill" href={LINKS.book} target="_blank" rel="noopener">
        Book a class
      </a>
      <button
        type="button"
        className={open ? "burger is-open" : "burger"}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <button type="button" className="burger is-open m-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <span />
              <span />
            </button>
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  className="m-link"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, transform: "translateY(24px)", filter: "blur(8px)" }}
                  animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
                  transition={{ delay: 0.05 * i, duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <a className="pill" href={LINKS.book} target="_blank" rel="noopener">
              Book a class
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
