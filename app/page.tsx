import Hero from "@/components/Hero";
import Wall from "@/components/Wall";
import Pic from "@/components/Pic";
import { Arrow, Plus } from "@/components/ui";
import Visit from "@/components/Visit";
import { LINKS } from "@/lib/data";

const STATEMENT = "Only eight beds in the room. Nowhere to disappear.";

type Plan = {
  key: string;
  tag: string;
  name: string;
  price: string;
  per: string;
  items: string[];
  cta: string;
  href: string;
  img: string;
  pos: string;
  hot?: boolean;
};

const PLANS: Plan[] = [
  {
    key: "intro",
    tag: "First visit",
    name: "Intro pack",
    price: "550K",
    per: "3 classes",
    items: ["3 Reformer classes", "Save 275K++", "Book online in seconds"],
    cta: "Book intro pack",
    href: LINKS.book,
    img: "lunge-smile",
    pos: "center 30%",
    hot: true,
  },
  {
    key: "unlimited",
    tag: "Most flexible",
    name: "The Unlimited",
    price: "3.2 MIL",
    per: "28 days",
    items: ["Unlimited Revive + Pilates", "All eight class formats", "Auto-renews every 28 days"],
    cta: "Start unlimited",
    href: LINKS.book,
    img: "group-neon",
    pos: "center 45%",
  },
  {
    key: "black",
    tag: "All access",
    name: "Black card",
    price: "3.5 MIL",
    per: "28 days",
    items: ["Unlimited Power + Revive", "28 coffees or matchas", "Monthly massage + InBody scan"],
    cta: "Ask on WhatsApp",
    href: LINKS.whatsapp,
    img: "blackcard-dark",
    pos: "center 50%",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <Wall />

      <section id="studio" className="sec frame studio-sec" aria-label="The studio">
        <div className="ambient ambient-soft" aria-hidden="true">
          <i className="glow g2" />
          <i className="streak s2" />
        </div>
        <figure className="float f-left" data-float="-1">
          <Pic name="team" alt="The Revive + Pilates team" sizes="(min-width: 1024px) 60vw, 100vw" pos="center 35%" />
        </figure>
        <p className="statement" data-read>
          {STATEMENT.split(" ").map((w, i) => (
            <span className="sw" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
        <figure className="float f-right" data-float="1">
          <Pic name="ring-man" alt="Member working with a Pilates ring" sizes="(min-width: 1024px) 22vw, 50vw" pos="center 30%" />
        </figure>
        <p className="studio-sub" data-blur>
          Intelligent programming. Coaches who know when to push. Playlists that carry you through.
        </p>
      </section>

      <section id="pricing" className="sec frame pricing-sec" aria-labelledby="pricing-title">
        <div className="ambient" aria-hidden="true">
          <i className="glow g2" />
          <i className="glow g3" />
        </div>
        <div className="pricing-head">
          <h2 id="pricing-title" className="h-xl" data-blur>
            Pick your <span className="pk">pace</span>
          </h2>
          <p className="pricing-note" data-blur>
            Prices in IDR, excluding 12.5% tax + 2.5% service
          </p>
        </div>
        <div className="plans">
          {PLANS.map((p) => (
            <div className={`plan-slot slot-${p.key}`} key={p.key} data-fly>
              <article className={p.hot ? "plan is-hot" : "plan"}>
                <div className="plan-media">
                  <Pic name={p.img} alt="" sizes={p.key === "black" ? "(min-width: 1024px) max(34vw, 80vh), 150vw" : "(min-width: 1024px) 34vw, 100vw"} pos={p.pos} />
                  <span className="plan-tag">{p.tag}</span>
                </div>
                <div className="plan-body">
                  <h3 className="plan-name">{p.name}</h3>
                  <p className="plan-price">
                    <span className="plan-amt">{p.price}</span>
                    <span className="plan-per">IDR / {p.per}</span>
                  </p>
                  <ul className="plan-list">
                    {p.items.map((it) => (
                      <li key={it}>
                        <Plus />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a className={`pill plan-cta ${p.hot ? "pill-pink" : "pill-line"}`} href={p.href} target="_blank" rel="noopener">
                    {p.cta} <Arrow />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      <Visit />
    </>
  );
}
