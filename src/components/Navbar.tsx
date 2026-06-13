"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F5F5DC]/95 backdrop-blur-sm border-b border-[#D5D2A8]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl font-bold text-[#3D2B1F] tracking-tight transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2 rounded-sm"
        >
          The Daily Grind
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`text-sm font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2 rounded-sm ${
                pathname === href
                  ? "text-[#4A7265]"
                  : "text-[#6B4F3A] hover:text-[#4A7265]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-[#3D2B1F] text-[#F5F5DC] text-sm font-medium px-5 py-2 rounded-full hover:bg-[#4A7265] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2"
          >
            Visit Us
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#3D2B1F] p-2 -mr-2 rounded-lg hover:bg-[#E8E6C8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265]"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F5F5DC] border-t border-[#D5D2A8] px-6 pb-4 flex flex-col animate-slide-down"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
              className={`py-3.5 text-base font-medium border-b border-[#D5D2A8]/60 last:border-b-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2 rounded-sm ${
                pathname === href ? "text-[#4A7265]" : "text-[#6B4F3A] hover:text-[#4A7265]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 text-center bg-[#3D2B1F] text-[#F5F5DC] font-semibold px-5 py-3 rounded-full text-sm hover:bg-[#4A7265] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2"
          >
            Visit Us
          </Link>
        </nav>
      )}
    </header>
  );
}
