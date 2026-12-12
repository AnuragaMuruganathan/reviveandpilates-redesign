import type { Metadata, Viewport } from "next";
import { Bebas_Neue } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Measure from "@/components/Measure";
import PageFx from "@/components/PageFx";
import "./globals.css";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font", display: "swap" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:4791";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Revive + Pilates | Reformer Pilates in Canggu + Umalas, Bali",
    template: "%s | Revive + Pilates",
  },
  description:
    "High-energy Reformer and Mat Pilates in Canggu and Umalas, Bali. 80+ classes every week, expert coaching and only eight beds in the room.",
  openGraph: {
    title: "Revive + Pilates",
    description: "Reformer Pilates, but make it strong. Canggu + Umalas, Bali.",
    images: ["/images/press-overhead.webp"],
    type: "website",
  },
  icons: { icon: "/brand/rp-black.png", apple: "/brand/rp-black.png" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bebas.variable}>
      <body>
        {/* Intro: a pink plus on paper swells into the dark scene. CSS only, so it
            clears itself even without JavaScript; skipped for reduced motion. */}
        <div className="loader" aria-hidden="true">
          <i />
        </div>
        <span id="top" />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Measure />
        <PageFx />
      </body>
    </html>
  );
}
