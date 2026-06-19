"use client";
import { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  return (
    <section id="contact" className="py-36 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32 items-start">
        {/* Left */}
        <div>
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-6 h-px bg-[#FF5A1F]" />
              <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
                Get in Touch
              </span>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <h2 className="text-[clamp(36px,5vw,80px)] font-black leading-[1.0] tracking-tight mb-6">
              Let&apos;s Create Something{" "}
              <em className="not-italic text-[#FF5A1F]">Remarkable.</em>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={140}>
            <p className="text-white/60 text-[17px] leading-[1.75] mb-12">
              Tell us about your event. Our team will respond within 24 hours with an initial brief and availability.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="flex flex-col gap-7">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <svg className="w-5 h-5 stroke-[#FF5A1F] fill-none mt-0.5 flex-shrink-0" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <div>
                  <div className="text-[11px] font-bold tracking-[2px] uppercase text-white/30 mb-1">Phone & WhatsApp</div>
                  <a href="tel:+254728702369" className="text-[15px] text-white/65 hover:text-[#FF5A1F] transition-colors">
                    +254 728 702 369
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <svg className="w-5 h-5 stroke-[#FF5A1F] fill-none mt-0.5 flex-shrink-0" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <div>
                  <div className="text-[11px] font-bold tracking-[2px] uppercase text-white/30 mb-1">Email</div>
                  <a href="mailto:cephas@switchtheagency.co.ke" className="text-[15px] text-white/65 hover:text-[#FF5A1F] transition-colors">
                    cephas@switchtheagency.co.ke
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <svg className="w-5 h-5 stroke-[#FF5A1F] fill-none mt-0.5 flex-shrink-0" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <div className="text-[11px] font-bold tracking-[2px] uppercase text-white/30 mb-1">Location</div>
                  <div className="text-[15px] text-white/65 leading-relaxed">
                    Nairobi, Kenya<br />Serving East Africa
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Right — form */}
        <RevealOnScroll delay={160}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40">
                  First Name
                </label>
                <input
                  name="fname"
                  type="text"
                  placeholder="John"
                  required
                  className="bg-[#222] border border-white/[0.08] text-white px-5 py-4 text-[15px] focus:outline-none focus:border-[#FF5A1F] transition-colors placeholder:text-white/25"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40">
                  Last Name
                </label>
                <input
                  name="lname"
                  type="text"
                  placeholder="Doe"
                  required
                  className="bg-[#222] border border-white/[0.08] text-white px-5 py-4 text-[15px] focus:outline-none focus:border-[#FF5A1F] transition-colors placeholder:text-white/25"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                placeholder="john@company.com"
                required
                className="bg-[#222] border border-white/[0.08] text-white px-5 py-4 text-[15px] focus:outline-none focus:border-[#FF5A1F] transition-colors placeholder:text-white/25"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40">
                Company / Organisation
              </label>
              <input
                name="company"
                type="text"
                placeholder="Company name"
                className="bg-[#222] border border-white/[0.08] text-white px-5 py-4 text-[15px] focus:outline-none focus:border-[#FF5A1F] transition-colors placeholder:text-white/25"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40">
                Type of Event
              </label>
              <select
                name="service"
                className="bg-[#222] border border-white/[0.08] text-white/70 px-5 py-4 text-[15px] focus:outline-none focus:border-[#FF5A1F] transition-colors appearance-none"
              >
                <option value="">Select event type...</option>
                {[
                  "Corporate Event",
                  "Brand Activation",
                  "Conference / Summit",
                  "Exhibition / Expo",
                  "Product Launch",
                  "Hybrid / Virtual Event",
                  "Government / Diplomatic",
                  "Roadshow",
                  "Other",
                ].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40">
                Tell Us About Your Event
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Date, location, expected attendance, brief description..."
                className="bg-[#222] border border-white/[0.08] text-white px-5 py-4 text-[15px] focus:outline-none focus:border-[#FF5A1F] transition-colors resize-y placeholder:text-white/25"
              />
            </div>

            <button
              type="submit"
              disabled={loading || sent}
              className={`mt-2 self-start inline-flex items-center gap-3 px-12 py-5 text-[13px] font-bold tracking-[1px] uppercase text-white transition-all duration-200 ${
                sent
                  ? "bg-green-500"
                  : "bg-[#FF5A1F] hover:bg-[#e04d15] hover:-translate-y-0.5"
              }`}
            >
              {sent
                ? "Message Sent ✓"
                : loading
                ? "Sending..."
                : "Send Enquiry →"}
            </button>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
