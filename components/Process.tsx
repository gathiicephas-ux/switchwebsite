import RevealOnScroll from "./RevealOnScroll";

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Deep-dive into your brand, objectives, audience, and ambitions. We ask the questions others miss.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-7 h-7">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Design",
    desc: "Creative concept development, mood boarding and experience design that pushes the boundary.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-7 h-7">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Plan",
    desc: "Comprehensive production planning, vendor management, logistics, and risk assessment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-7 h-7">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Execute",
    desc: "Flawless on-site production and event management. Every detail, every moment, delivered perfectly.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-7 h-7">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
  {
    num: "05",
    title: "Measure",
    desc: "Post-event analytics, ROI reporting, and brand impact measurement to prove the value delivered.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-7 h-7">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 px-6 md:px-12 bg-[#222]">
      <div className="max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-[#FF5A1F]" />
            <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
              How We Work
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight mb-16">
            From Brief to<br />Standing Ovation
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0.5">
          {steps.map((s, i) => (
            <RevealOnScroll key={s.num} delay={i * 70}>
              <div className="bg-[#0A0A0A] p-8 md:p-10 border-t-[3px] border-transparent hover:border-[#FF5A1F] transition-colors duration-300 h-full group">
                <div className="text-[64px] font-black text-white/[0.04] leading-none mb-6 tracking-tight">
                  {s.num}
                </div>
                <div className="mb-5">{s.icon}</div>
                <h3 className="text-lg font-extrabold mb-4 tracking-tight">{s.title}</h3>
                <p className="text-sm text-white/50 leading-[1.75]">{s.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
