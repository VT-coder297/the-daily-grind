"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle, ChevronDown } from "lucide-react";

const reasons = [
  { value: "", label: "Select a reason…" },
  { value: "general",  label: "General Inquiry" },
  { value: "catering", label: "Catering" },
  { value: "events",   label: "Event Space Rental" },
] as const;

const fieldClass =
  "w-full border border-[#D5D2A8] rounded-xl px-4 py-3 text-sm bg-[#F5F5DC] text-[#3D2B1F] placeholder:text-[#9E9878] focus:outline-none focus:border-[#4A7265] focus:ring-1 focus:ring-[#4A7265]/30 transition-all";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", reason: "", message: "" });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12 animate-fade-in-up">
        <p className="text-[#4A7265] text-xs uppercase tracking-widest mb-2">Get in touch</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-[#3D2B1F]">Say hello.</h1>
        <p className="mt-3 text-[#6B4F3A] max-w-xl">
          Whether you have a quick question or want to plan something special, we&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        {/* Form column */}
        <div className="md:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-scale-in">
              <CheckCircle size={52} className="text-[#4A7265] mb-4" />
              <h2 className="font-display text-2xl font-bold text-[#3D2B1F] mb-2">Message received!</h2>
              <p className="text-[#6B4F3A] max-w-sm">
                We&apos;ll get back to you within one business day. Come say hi in person in the meantime.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", reason: "", message: "" }); }}
                className="mt-6 text-sm text-[#4A7265] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2 rounded-sm"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-[#6B4F3A] uppercase tracking-wide">
                  Name <span className="text-[#4A7265]">*</span>
                </label>
                <input
                  id="name" name="name" required
                  value={form.name} onChange={handleChange}
                  placeholder="Your full name"
                  className={fieldClass}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-[#6B4F3A] uppercase tracking-wide">
                  Email <span className="text-[#4A7265]">*</span>
                </label>
                <input
                  id="email" name="email" type="email" required
                  value={form.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>

              {/* Reason for Contact — dropdown */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reason" className="text-xs font-semibold text-[#6B4F3A] uppercase tracking-wide">
                  Reason for Contact <span className="text-[#4A7265]">*</span>
                </label>
                <div className="relative">
                  <select
                    id="reason" name="reason" required
                    value={form.reason} onChange={handleChange}
                    className={`${fieldClass} appearance-none pr-10 cursor-pointer ${
                      form.reason === "" ? "text-[#9E9878]" : "text-[#3D2B1F]"
                    }`}
                  >
                    {reasons.map(({ value, label }) => (
                      <option key={value} value={value} disabled={value === ""}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A7060] pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-[#6B4F3A] uppercase tracking-wide">
                  Message <span className="text-[#4A7265]">*</span>
                </label>
                <textarea
                  id="message" name="message" required rows={6}
                  value={form.message} onChange={handleChange}
                  placeholder={
                    form.reason === "catering"
                      ? "Tell us about your event size, date, and what kind of catering you have in mind…"
                      : form.reason === "events"
                      ? "Tell us about your event — headcount, preferred date, and what you're celebrating…"
                      : "What's on your mind?"
                  }
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="self-start bg-[#3D2B1F] text-[#F5F5DC] font-semibold px-8 py-3 rounded-full hover:bg-[#4A7265] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <aside className="md:col-span-2 flex flex-col gap-8">
          <div className="bg-[#E8E6C8] rounded-2xl p-6 border border-[#D5D2A8]">
            <p className="text-xs uppercase tracking-widest text-[#4A7265] mb-4">Find us</p>
            <ul className="flex flex-col gap-4 text-sm text-[#6B4F3A]">
              <li className="flex gap-3">
                <MapPin size={16} className="text-[#4A7265] shrink-0 mt-0.5" aria-hidden="true" />
                <span>123 Expresso Lane<br />Downtown District</span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-[#4A7265] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="tel:+15035550123" className="hover:text-[#4A7265] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-1 rounded-sm">(503) 555-0123</a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-[#4A7265] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="mailto:hello@thedailygrind.com" className="hover:text-[#4A7265] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-1 rounded-sm">
                  hello@thedailygrind.com
                </a>
              </li>
            </ul>

            <div className="mt-5 pt-5 border-t border-[#D5D2A8]">
              <p className="text-xs uppercase tracking-widest text-[#4A7265] mb-3">Hours</p>
              <ul className="flex flex-col gap-2 text-sm text-[#6B4F3A]">
                {[
                  { day: "Mon – Fri", time: "7:00 am – 6:00 pm" },
                  { day: "Sat – Sun", time: "8:00 am – 4:00 pm" },
                ].map(({ day, time }) => (
                  <li key={day} className="flex justify-between">
                    <span className="font-semibold text-[#3D2B1F]">{day}</span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} className="text-[#4A7265]" aria-hidden="true" />{time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-5 border-t border-[#D5D2A8] flex gap-4 text-sm text-[#6B4F3A]">
              <a href="#" className="hover:text-[#4A7265] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-1 rounded-sm">Instagram</a>
              <a href="#" className="hover:text-[#4A7265] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-1 rounded-sm">Facebook</a>
              <a href="#" className="hover:text-[#4A7265] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-1 rounded-sm">X</a>
            </div>
          </div>

          <div className="bg-[#3D2B1F] text-[#C4BEA0] rounded-2xl p-6">
            <p className="font-display font-bold text-[#F5F5DC] mb-2">We reply fast.</p>
            <p className="text-sm leading-relaxed">
              General questions usually get a response the same day. Event and wholesale inquiries within one business day.
            </p>
          </div>
        </aside>
      </div>

      {/* Map Section */}
      <div className="mt-16 pt-12 border-t border-[#D5D2A8]">
        <p className="text-[#4A7265] text-xs uppercase tracking-widest mb-2">Our location</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl font-bold text-[#3D2B1F]">Find us in the heart of downtown.</h2>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=123+Espresso+Lane+Portland+OR"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#3D2B1F] text-[#F5F5DC] font-semibold px-6 py-3 rounded-full hover:bg-[#4A7265] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-2"
          >
            <MapPin size={14} aria-hidden="true" />
            Get Directions
          </a>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[#D5D2A8] h-72 md:h-96">
          <iframe
            src="https://maps.google.com/maps?q=123+Espresso+Lane+Portland+OR&output=embed&z=15"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Daily Grind location map"
          />
        </div>
      </div>
    </div>
  );
}
