import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coffee Menu — Espresso, Pour-Overs & Artisanal Beans",
  description:
    "Explore The Daily Grind's full menu. Espresso drinks, single-origin pour-overs, nitro cold brew, and fresh pastries. Artisanal roasted beans from Ethiopia, Colombia & Guatemala. Made to order in Portland, OR.",
  alternates: { canonical: "https://thedailygrind.com/menu" },
  openGraph: {
    title: "Coffee Menu — Espresso, Pour-Overs & Artisanal Beans | The Daily Grind",
    description:
      "Espresso, pour-overs, cold brew, and fresh pastries. Artisanal roasted beans, everything made to order at The Daily Grind Portland.",
    url: "https://thedailygrind.com/menu",
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
