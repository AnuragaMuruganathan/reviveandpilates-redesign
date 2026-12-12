import type { ReactNode, JSX } from "react";

/* Kinetic heading: each word sits in its own clipped line box, so the
   reveal never moves anything outside the heading. Words wrapped in *stars*
   are set in the logo pink. */
export function Kin({
  as: Tag = "h2",
  text,
  className,
  id,
}: {
  as?: keyof JSX.IntrinsicElements;
  text: string;
  className?: string;
  id?: string;
}) {
  const lines = text.split("\n");
  const T = Tag as "h2";
  return (
    <T className={className ? `kin ${className}` : "kin"} id={id}>
      {lines.map((line, li) => (
        <span className="ln" key={li}>
          {line.split(" ").map((word, wi) => {
            const pink = word.startsWith("*") && word.endsWith("*");
            const w = pink ? word.slice(1, -1) : word;
            return (
              <span className="w" key={wi}>
                <span className={pink ? "pk" : undefined}>{w}</span>
              </span>
            );
          })}
        </span>
      ))}
    </T>
  );
}

export function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

export function Btn({
  href,
  children,
  variant = "pink",
  external = true,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "pink" | "line" | "ink" | "paper";
  external?: boolean;
  className?: string;
}) {
  const ext = external && href.startsWith("http");
  return (
    <a
      href={href}
      className={`btn btn-${variant}${className ? ` ${className}` : ""}`}
      {...(ext ? { target: "_blank", rel: "noopener" } : {})}
    >
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

/* The pink plus from the logo, used as the site's one motif. */
export function Plus({ className }: { className?: string }) {
  return (
    <svg className={className ? `plus ${className}` : "plus"} viewBox="0 0 10 10" aria-hidden="true">
      <path d="M3.6 0h2.8v3.6H10v2.8H6.4V10H3.6V6.4H0V3.6h3.6z" fill="currentColor" />
    </svg>
  );
}

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <div className="mq-row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span className="mq-item" key={i}>
          {t}
          <Plus />
        </span>
      ))}
    </div>
  );
  return (
    <div className={className ? `mq ${className}` : "mq"}>
      <div className="mq-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" width="22" height="22">
          <path d="M12 2.5l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.5l-6 3.3 1.3-6.7-5-4.6 6.8-.8z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

/* Line drawing of a reformer, after the illustration on the original home
   page. Draws itself as the section scrolls into view. */
export function ReformerLine({ className }: { className?: string }) {
  return (
    <svg className={className ? `draw reformer ${className}` : "draw reformer"} viewBox="0 0 520 150" fill="none" aria-hidden="true">
      <rect x="10" y="104" width="500" height="16" rx="4" />
      <line x1="22" y1="112" x2="498" y2="112" />
      <rect x="196" y="78" width="134" height="20" rx="6" />
      <line x1="206" y1="88" x2="310" y2="88" />
      <rect x="338" y="80" width="14" height="10" rx="3" />
      <path d="M58 104c6-8 10 8 16 0s10 8 16 0 10 8 16 0 10 8 16 0 10 8 16 0 10 8 16 0" />
      <rect x="26" y="96" width="30" height="8" rx="2" />
      <line x1="34" y1="96" x2="40" y2="44" />
      <line x1="48" y1="96" x2="40" y2="44" />
      <circle cx="40" cy="38" r="6" />
      <path d="M352 76h18v-14h8v14" />
      <line x1="378" y1="62" x2="488" y2="26" />
      <line x1="488" y1="26" x2="488" y2="104" />
      <circle cx="488" cy="22" r="6" />
      <path d="M300 74l8-10 8 10z" />
      <line x1="22" y1="120" x2="22" y2="142" />
      <line x1="34" y1="120" x2="34" y2="142" />
      <line x1="482" y1="120" x2="482" y2="142" />
      <line x1="494" y1="120" x2="494" y2="142" />
      <line x1="0" y1="146" x2="520" y2="146" />
    </svg>
  );
}
