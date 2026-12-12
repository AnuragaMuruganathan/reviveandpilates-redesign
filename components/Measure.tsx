"use client";

import { useEffect } from "react";

/* Writes the real header and footer heights into CSS variables, so the
   hero fills the screen under the header and the last section plus the
   footer fill exactly one screen at the bottom of every page. */
export default function Measure() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    const write = () => {
      if (header) root.style.setProperty("--header-h", `${Math.round(header.getBoundingClientRect().height)}px`);
      if (footer) root.style.setProperty("--footer-h", `${Math.round(footer.getBoundingClientRect().height)}px`);
    };
    write();
    const ro = new ResizeObserver(write);
    if (header) ro.observe(header);
    if (footer) ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
