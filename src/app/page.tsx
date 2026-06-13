import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Coffee, Leaf, Users, Clock, MapPin, Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "The Daily Grind — Best Espresso & Cozy Coffee Shop in Portland, OR",
  },
  description:
    "Visit The Daily Grind for the best espresso in Portland. Artisanal roasted beans, pour-overs, nitro cold brew, and a cozy study space at 123 Espresso Lane, Downtown Portland.",
  alternates: { canonical: "https://thedailygrind.com" },
  openGraph: {
    title: "The Daily Grind — Best Espresso & Cozy Coffee Shop in Portland, OR",
    description:
      "Artisanal roasted beans, cozy study space, and Portland's best espresso. Open 7 days a week at 123 Espresso Lane.",
    url: "https://thedailygrind.com",
  },
};

const featuredDrinks = [
  {
    name: "Signature Dirty Chai",
    description: "House-spiced chai pulled with a double shot of single-origin espresso. Warmth in every sip.",
    price: "$6.50",
    tag: "Staff Pick",
  },
  {
    name: "Maple Oat Latte",
    description: "Steamed oat milk, real maple syrup, a hint of vanilla, topped with a dusting of cinnamon.",
    price: "$6.00",
    tag: "Seasonal",
  },
  {
    name: "Cold Brew Flight",
    description: "Three 3oz pours — house blend, single origin, and a nitro cold brew. Side-by-side tasting.",
    price: "$9.00",
    tag: "Popular",
  },
];

const hours = [
  { day: "Mon – Fri", time: "7:00 am – 6:00 pm" },
  { day: "Sat – Sun", time: "8:00 am – 4:00 pm" },
];

const ADDRESS = "123 Expresso Lane, Downtown District";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center text-[#F5F5DC] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?fit=crop&w=1920"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#261710]/92 via-[#3D2B1F]/78 to-[#3D2B1F]/25" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-44 w-full">
          <p className="text-[#9EC8B8] text-sm uppercase tracking-[0.2em] mb-5 font-medium animate-fade-in-up">
            Portland, OR · Since 2018
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] mb-5 max-w-2xl animate-fade-in-up animate-delay-100">
            Your Neighborhood<br />Sanctuary
          </h1>
          <p className="text-[#D5D2A8] text-base sm:text-xl max-w-sm mb-10 leading-relaxed font-light animate-fade-in-up animate-delay-200">
            Artisanal brews and community vibes.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 animate-fade-in-up animate-delay-300">
            <Link
              href="/menu"
              className="bg-[#4A7265] text-[#F5F5DC] font-semibold px-8 py-3.5 rounded-full hover:bg-[#3E6258] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5DC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3D2B1F]"
            >
              View Menu <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="border border-[#D5D2A8]/50 text-[#F5F5DC] font-medium px-8 py-3.5 rounded-full hover:bg-white/10 hover:border-[#D5D2A8] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5DC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3D2B1F]"
            >
              Find Us
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-40">
          <div className="w-px h-10 bg-[#F5F5DC] animate-pulse" />
        </div>
      </section>

      {/* Visit Us */}
      <section id="visit" className="bg-[#3D2B1F] text-[#C4BEA0]">
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <div>
            <p className="text-[#9EC8B8] text-xs uppercase tracking-widest mb-4">Hours</p>
            <ul className="flex flex-col gap-0">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex justify-between items-center py-3 border-b border-[#6B4F3A]">
                  <span className="font-semibold text-[#F5F5DC]">{day}</span>
                  <span className="flex items-center gap-2 text-sm">
                    <Clock size={13} className="text-[#9EC8B8]" />
                    {time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[#9EC8B8] text-xs uppercase tracking-widest mb-4">Find Us</p>
            <p className="flex items-start gap-3 text-sm leading-relaxed">
              <MapPin size={16} className="text-[#9EC8B8] shrink-0 mt-0.5" />
              {ADDRESS}
            </p>
            <p className="flex items-center gap-3 text-sm mt-3">
              <Phone size={15} className="text-[#9EC8B8] shrink-0" />
              <a href="tel:+15035550123" className="hover:text-[#F5F5DC] transition-colors">(503) 555-0123</a>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="font-display text-2xl font-bold text-[#F5F5DC] mb-2 md:text-right">
              Come as you are.
            </p>
            <p className="text-sm mb-6 md:text-right">
              No reservation needed. Just good coffee and good people.
            </p>
            <Link
              href="/contact"
              className="bg-[#4A7265] text-[#F5F5DC] font-semibold px-7 py-3 rounded-full hover:bg-[#3E6258] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3D2B1F]"
            >
              Get in Touch <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Strip */}
      <section className="bg-[#E8E6C8] border-b border-[#D5D2A8]">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Leaf size={22} />,
              title: "Ethically Sourced",
              desc: "Direct-trade relationships with farmers in Colombia, Ethiopia, and Guatemala.",
            },
            {
              icon: <Coffee size={22} />,
              title: "Freshly Roasted",
              desc: "Beans roasted in our back room every Tuesday and Friday — never sitting more than a week.",
            },
            {
              icon: <Users size={22} />,
              title: "Community First",
              desc: "We host open-mic nights, local art shows, and free morning coffee for first responders.",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex gap-4 items-start">
              <div className="text-[#4A7265] mt-1 shrink-0">{icon}</div>
              <div>
                <p className="font-display font-bold text-[#3D2B1F] mb-1">{title}</p>
                <p className="text-sm text-[#6B4F3A] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Drinks */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[#4A7265] text-xs uppercase tracking-widest mb-2">On the bar</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#3D2B1F]">
              Drinks worth staying for
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-[#6B4F3A] hover:text-[#4A7265] transition-colors shrink-0"
          >
            Full menu <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredDrinks.map((drink) => (
            <div
              key={drink.name}
              className="bg-[#E8E6C8] rounded-2xl p-6 border border-[#D5D2A8] hover:border-[#4A7265]/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-semibold bg-[#3D2B1F] text-[#9EC8B8] px-3 py-1 rounded-full">
                  {drink.tag}
                </span>
                <span className="font-bold text-[#3D2B1F]">{drink.price}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#3D2B1F] mb-2">{drink.name}</h3>
              <p className="text-sm text-[#6B4F3A] leading-relaxed">{drink.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link
            href="/menu"
            className="flex items-center gap-1 text-sm font-medium text-[#6B4F3A] hover:text-[#4A7265] transition-colors"
          >
            Full menu <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#3D2B1F] text-[#C4BEA0]">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#9EC8B8] text-xs uppercase tracking-widest mb-3">Our story</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#F5F5DC] mb-6 leading-snug">
              Started with one bag of beans and a lot of nerve.
            </h2>
            <p className="leading-relaxed mb-4">
              In 2018, Maya and Derek left their office jobs, bought a used La Marzocco, and opened a 400 sq ft shop
              on Expresso Lane. They had no investors, no backup plan, and a genuine belief that their neighborhood
              deserved better coffee.
            </p>
            <p className="leading-relaxed">
              Six years later, The Daily Grind has become the living room this block never knew it needed — a place
              where regulars know each other&apos;s names, and strangers don&apos;t stay strangers for long.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: "6+", label: "Years open" },
              { number: "12", label: "Origin partners" },
              { number: "340+", label: "Weekly regulars" },
              { number: "4.9★", label: "Google rating" },
            ].map(({ number, label }) => (
              <div key={label} className="bg-[#4E3828] rounded-2xl p-6 text-center hover:scale-105 hover:bg-[#5A4030] transition-all duration-200">
                <p className="font-display text-3xl font-extrabold text-[#9EC8B8]">{number}</p>
                <p className="text-sm text-[#C4BEA0] mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-[#4A7265] text-xs uppercase tracking-widest mb-3">Hours</p>
          <h2 className="font-display text-3xl font-bold text-[#3D2B1F] mb-8">Come find us</h2>
          <ul className="flex flex-col gap-0">
            {hours.map(({ day, time }) => (
              <li
                key={day}
                className="flex justify-between items-center py-4 border-b border-[#D5D2A8]"
              >
                <span className="font-semibold text-[#3D2B1F]">{day}</span>
                <span className="text-[#6B4F3A] flex items-center gap-2">
                  <Clock size={14} className="text-[#4A7265]" />
                  {time}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 text-sm text-[#6B4F3A]">
            <p className="flex items-center gap-2">
              <MapPin size={15} className="text-[#4A7265]" /> {ADDRESS}
            </p>
            <p className="flex items-center gap-2">
              <Phone size={15} className="text-[#4A7265]" /> (503) 555-0123
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-[#3D2B1F] text-[#F5F5DC] font-medium px-6 py-3 rounded-full hover:bg-[#4A7265] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2"
          >
            Send us a message <ArrowRight size={14} />
          </Link>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#D5D2A8] h-72 md:h-auto bg-[#E8E6C8] flex items-center justify-center">
          <div className="text-center text-[#6B4F3A]">
            <MapPin size={32} className="mx-auto mb-2 text-[#4A7265]" />
            <p className="font-display text-lg font-bold text-[#3D2B1F]">{ADDRESS}</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-[#4A7265] hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
