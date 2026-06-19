import RevealOnScroll from "./RevealOnScroll";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/>
      </svg>
    ),
    title: "Experiential Marketing",
    desc: "Immersive brand activations that create emotional connections and drive measurable consumer action.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: "Corporate Events",
    desc: "Board retreats, award ceremonies, annual conferences and AGMs executed with precision and elegance.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    title: "Brand Activations",
    desc: "On-ground activations that put your brand face-to-face with your target market, creating lasting impressions.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "Exhibitions & Expos",
    desc: "Custom exhibition stands, trade show production and expo management that commands attention on the floor.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
      </svg>
    ),
    title: "Hybrid & Virtual Events",
    desc: "Seamless integration of live and digital audiences for conferences, launches and activations without boundaries.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
      </svg>
    ),
    title: "AV Production",
    desc: "State-of-the-art audio, video, lighting and staging solutions that transform any venue into a world-class production.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <path d="M2 20h20M4 20V10l8-6 8 6v10"/><rect x="9" y="14" width="6" height="6"/>
      </svg>
    ),
    title: "Stage Design",
    desc: "Bespoke stage architecture, scenic design and set construction that becomes the visual anchor of your event.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: "Roadshows",
    desc: "Multi-city brand roadshows that take your message to market, consistently and powerfully, across East Africa.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth={1.5} className="w-9 h-9">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Government & Diplomatic Events",
    desc: "Protocol-compliant, high-security event management for embassies, ministries, and official state functions.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-6 md:px-12 bg-[#F7F7F7]">
      <div className="max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-[#FF5A1F]" />
            <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
              What We Do
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight text-[#0A0A0A] mb-4">
            End-to-End Event<br />Production & Strategy
          </h2>
        </RevealOnScroll>
        <RevealOnScroll delay={140}>
          <p className="text-black/55 text-[17px] leading-[1.75] max-w-xl mb-16">
            From concept to execution, we handle every dimension of your brand experience — leaving nothing to chance.
          </p>
        </RevealOnScroll>
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
        {services.map((s, i) => (
          <RevealOnScroll key={s.title} delay={i * 50}>
            <div className="service-card bg-white p-10 md:p-12 group hover:bg-[#0A0A0A] transition-colors duration-300 cursor-pointer h-full">
              <div className="w-14 h-14 flex items-center justify-center mb-7">
                {s.icon}
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-[#0A0A0A] group-hover:text-white transition-colors tracking-tight">
                {s.title}
              </h3>
              <p className="text-sm leading-[1.75] text-black/55 group-hover:text-white/55 transition-colors">
                {s.desc}
              </p>
              <div className="mt-7 flex items-center gap-2 text-[11px] font-bold tracking-[2px] uppercase text-[#FF5A1F] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-8px] group-hover:translate-x-0">
                Explore
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 12 12"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
