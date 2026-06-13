import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const OG_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?fit=crop&w=1200&h=630&q=80";

export const metadata: Metadata = {
  metadataBase: new URL("https://thedailygrind.com"),
  title: {
    template: "%s | The Daily Grind",
    default: "The Daily Grind — Best Espresso in Portland, OR",
  },
  description:
    "The Daily Grind is Portland's favorite neighborhood coffee shop. Best espresso in Portland, artisanal roasted beans, pour-overs, cold brew, and a cozy study space at 123 Espresso Lane.",
  keywords: [
    "best espresso in Portland",
    "artisanal roasted beans",
    "cozy study space Portland",
    "coffee shop Portland OR",
    "pour over coffee Portland",
    "cold brew Portland",
    "neighborhood cafe Portland",
    "single origin coffee",
    "ethically sourced coffee",
    "Portland coffee roaster",
  ],
  authors: [{ name: "The Daily Grind" }],
  creator: "The Daily Grind",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thedailygrind.com",
    siteName: "The Daily Grind",
    title: "The Daily Grind — Best Espresso in Portland, OR",
    description:
      "Artisanal roasted beans, cozy study space, and the best espresso in Portland at 123 Espresso Lane.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "The Daily Grind coffee shop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Daily Grind — Best Espresso in Portland, OR",
    description:
      "Portland's neighborhood coffee shop. Artisanal roasted beans, cozy study space, and exceptional espresso.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CoffeeShop",
  name: "The Daily Grind",
  description:
    "Portland's neighborhood coffee shop serving the best espresso, artisanal roasted beans, and a cozy study space since 2018.",
  url: "https://thedailygrind.com",
  telephone: "+15035550123",
  email: "hello@thedailygrind.com",
  image: OG_IMAGE,
  priceRange: "$$",
  servesCuisine: ["Coffee", "Espresso", "Pour-Over Coffee", "Cold Brew"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Espresso Lane",
    addressLocality: "Portland",
    addressRegion: "OR",
    postalCode: "97201",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.5231,
    longitude: -122.6765,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "340",
  },
  hasMenu: "https://thedailygrind.com/menu",
  sameAs: [
    "https://instagram.com/thedailygrindpdx",
    "https://facebook.com/thedailygrindpdx",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
