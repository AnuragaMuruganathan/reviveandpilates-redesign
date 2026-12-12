import Link from "next/link";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="sec frame nf" aria-labelledby="nf-title">
      <h1 id="nf-title" className="h-xl">
        Page <span className="pk">not found</span>
      </h1>
      <Link href="/" className="pill pill-pink">
        Back to the studio <Arrow />
      </Link>
    </section>
  );
}
