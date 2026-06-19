import RevealOnScroll from "./RevealOnScroll";

const reasons = [
  {
    num: "01",
    title: "Proven Track Record",
    desc: "1,000+ events delivered for East Africa's most respected brands, embassies, and government institutions. We don't experiment with your event.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-8 h-8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Dedicated Team",
    desc: "Our multidisciplinary team of strategists, creative directors, producers, and technicians work exclusively on your brief — no juggling.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-8 h-8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Cutting-Edge Technology",
    desc: "From LED walls and holographic displays to livestreaming and event apps — we bring the tech that makes your event unforgettable.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-8 h-8">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Measurable Impact",
    desc: "Every event we produce is designed to drive business outcomes. We measure reach, engagement, sentiment, and ROI — always.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-8 h-8">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
];

export default function WhySwitch() {
  return (
    <section id="why" className="py-28 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-[#FF5A1F]" />
            <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
              Why Switch
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight mb-16">
            The Difference Is<br />In the Details
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5">
          {reasons.map((r, i) => (
            <RevealOnScroll key={r.num} delay={i * 70}>
              <div className="bg-[#222] p-10 relative overflow-hidden hover:bg-[#2a2a2a] transition-colors duration-300 h-full">
                <div className="absolute top-4 right-4 text-[80px] font-black text-white/[0.04] leading-none select-none">
                  {r.num}
                </div>
                <div className="mb-6">{r.icon}</div>
                <h3 className="text-xl font-extrabold mb-4 tracking-tight leading-tight">{r.title}</h3>
                <p className="text-sm text-white/50 leading-[1.75]">{r.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
