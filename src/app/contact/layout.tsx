import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Us — Hours, Location & Contact",
  description:
    "Visit The Daily Grind at 123 Espresso Lane, Downtown Portland, OR. Open Mon–Fri 7am–6pm and Sat–Sun 8am–4pm. Contact us for catering, event bookings, and general inquiries.",
  alternates: { canonical: "https://thedailygrind.com/contact" },
  openGraph: {
    title: "Find Us — Hours, Location & Contact | The Daily Grind",
    description:
      "123 Espresso Lane, Downtown Portland. Open 7 days a week. Call (503) 555-0123 or send a message for catering and private event inquiries.",
    url: "https://thedailygrind.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
