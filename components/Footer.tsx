import { LINKS, NAV } from "@/lib/data";

/* One-row footer: logo, the same four anchors as the header, contact links. */
export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <a href="#top" className="f-logo" aria-label="Revive + Pilates, back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/revive-pilates-white.png" alt="Revive + Pilates" width={606} height={360} loading="lazy" />
      </a>
      <nav className="f-nav" aria-label="Footer">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="f-link">
            {n.label}
          </a>
        ))}
      </nav>
      <div className="f-nav">
        <a className="f-link" href={LINKS.instagram} target="_blank" rel="noopener">
          Instagram
        </a>
        <a className="f-link" href={LINKS.whatsapp} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <a className="f-link" href={LINKS.email}>
          Email
        </a>
        <a className="f-link" href={LINKS.powerRevive} target="_blank" rel="noopener">
          Power + Revive
        </a>
      </div>
      <p className="f-copy">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Revive + Pilates · Canggu + Umalas, Bali
      </p>
    </footer>
  );
}
