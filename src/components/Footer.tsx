import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#3D2B1F] text-[#C4BEA0]">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-lg font-bold text-[#F5F5DC] mb-2">The Daily Grind</p>
          <p className="text-sm leading-relaxed">
            Your neighborhood ritual.<br />Ethically sourced. Freshly roasted.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-[#9EC8B8] mb-3">Navigate</p>
          <ul className="flex flex-col text-sm">
            <li><Link href="/" className="block py-2 hover:text-[#F5F5DC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-1 rounded-sm">Home</Link></li>
            <li><Link href="/menu" className="block py-2 hover:text-[#F5F5DC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-1 rounded-sm">Menu</Link></li>
            <li><Link href="/events" className="block py-2 hover:text-[#F5F5DC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-1 rounded-sm">Events</Link></li>
            <li><Link href="/contact" className="block py-2 hover:text-[#F5F5DC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-1 rounded-sm">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-[#9EC8B8] mb-3">Find Us</p>
          <p className="text-sm leading-relaxed">
            123 Expresso Lane<br />Downtown District<br />
            <a href="tel:+15035550123" className="hover:text-[#F5F5DC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-1 rounded-sm">(503) 555-0123</a>
          </p>
          <div className="mt-4">
            <p className="text-xs text-[#8A7060] mb-2">Tag us in your morning brew</p>
            <div className="flex gap-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#C4BEA0] hover:text-[#F5F5DC] hover:bg-[#4E3828] hover:scale-110 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#C4BEA0] hover:text-[#F5F5DC] hover:bg-[#4E3828] hover:scale-110 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#6B4F3A] py-4 text-center text-xs text-[#8A7060]">
        © {new Date().getFullYear()} The Daily Grind. All rights reserved.
      </div>
    </footer>
  );
}
