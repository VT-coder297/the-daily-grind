import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Events — Open Mics, Coffee Tastings & Workshops",
  description:
    "Join us at The Daily Grind Portland for open mic nights, single-origin coffee tastings, latte art workshops, and local art shows. Free and ticketed events every month.",
  alternates: { canonical: "https://thedailygrind.com/events" },
  openGraph: {
    title: "Events — Open Mics, Coffee Tastings & Workshops | The Daily Grind",
    description:
      "Open mic nights, coffee tastings, latte art workshops, and more. Something's always happening at The Daily Grind in Portland.",
    url: "https://thedailygrind.com/events",
  },
};

const events = [
  {
    date: "Jun 20",
    day: "Friday",
    time: "7:00 pm",
    title: "Open Mic Night",
    desc: "Bring your voice, your guitar, or your poetry. All genres welcome. Sign up at the bar.",
    tag: "Free",
  },
  {
    date: "Jun 25",
    day: "Wednesday",
    time: "6:30 pm",
    title: "Single Origin Tasting",
    desc: "Our head roaster walks you through three new origins side-by-side. Limited to 20 seats.",
    tag: "Ticketed",
  },
  {
    date: "Jul 4",
    day: "Friday",
    time: "All day",
    title: "Local Artist Showcase",
    desc: "New work from three Portland painters hangs in the shop for the month of July. Opening reception July 4th.",
    tag: "Free",
  },
  {
    date: "Jul 12",
    day: "Saturday",
    time: "10:00 am",
    title: "Latte Art Workshop",
    desc: "Two-hour hands-on workshop with our barista champion. Learn the tulip, the rosetta, and the heart.",
    tag: "Ticketed",
  },
];

const tagColors: Record<string, string> = {
  Free:     "bg-[#4A7265] text-[#F5F5DC]",
  Ticketed: "bg-[#3D2B1F] text-[#9EC8B8]",
};

export default function EventsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14 animate-fade-in-up">
        <p className="text-[#4A7265] text-xs uppercase tracking-widest mb-2">What&apos;s on</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-[#3D2B1F]">Events</h1>
        <p className="mt-3 text-[#6B4F3A] max-w-xl">
          From open mics to coffee tastings — there&apos;s always something happening at The Daily Grind.
        </p>
      </div>

      {/* Event list */}
      <div className="flex flex-col gap-5">
        {events.map((event) => (
          <div
            key={event.title}
            className="grid md:grid-cols-[100px_1fr] gap-6 p-6 rounded-2xl border border-[#D5D2A8] bg-[#F5F5DC] hover:border-[#4A7265]/50 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
          >
            {/* Date block */}
            <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-0">
              <div className="text-center md:text-left">
                <p className="font-display text-3xl font-extrabold text-[#4A7265] leading-none">
                  {event.date.split(" ")[1]}
                </p>
                <p className="text-xs uppercase tracking-widest text-[#6B4F3A] mt-1">
                  {event.date.split(" ")[0]}
                </p>
              </div>
              <p className="text-xs text-[#8A7060] md:mt-2">{event.day}</p>
            </div>

            {/* Detail block */}
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h2 className="font-display text-xl font-bold text-[#3D2B1F]">{event.title}</h2>
                <span className={`text-xs font-semibold px-3 py-0.5 rounded-full ${tagColors[event.tag]}`}>
                  {event.tag}
                </span>
              </div>
              <p className="text-sm text-[#6B4F3A] leading-relaxed mb-3">{event.desc}</p>
              <p className="flex items-center gap-1.5 text-xs text-[#8A7060]">
                <Clock size={12} className="text-[#4A7265]" /> {event.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Private event CTA */}
      <div className="mt-14 bg-[#3D2B1F] text-[#C4BEA0] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="flex items-center gap-2 text-[#9EC8B8] text-xs uppercase tracking-widest mb-2">
            <Calendar size={13} /> Private Events
          </p>
          <h2 className="font-display text-2xl font-bold text-[#F5F5DC] mb-2">
            Want to host your own?
          </h2>
          <p className="text-sm max-w-md">
            We open the shop for private bookings — birthdays, team offsites, pop-ups, and more. Seats up to 40.
          </p>
        </div>
        <Link
          href="/contact?type=event"
          className="shrink-0 bg-[#4A7265] text-[#F5F5DC] font-semibold px-7 py-3 rounded-full hover:bg-[#3E6258] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center gap-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EC8B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3D2B1F]"
        >
          Inquire <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
