import RevealOnScroll from "./RevealOnScroll";

const testimonials = [
  {
    quote:
      "Switch delivered our annual partner summit to the highest standard we have ever experienced in East Africa. From the stage design to the AV production — flawless. Our guests are still talking about it.",
    name: "James Mwangi",
    role: "Country Director · Microsoft East Africa",
  },
  {
    quote:
      "We have worked with Switch on our national conference for three consecutive years. Their attention to protocol, diplomatic sensitivities, and production quality is unmatched in the region.",
    name: "Dr. Fatuma Hassan",
    role: "Events Director · German Embassy Nairobi",
  },
  {
    quote:
      "The roadshow Switch ran for us across 8 cities was a masterclass in logistics and brand experience. Consumer engagement exceeded every KPI we set. We wouldn't use anyone else.",
    name: "Grace Akinyi",
    role: "Marketing Director · AA Kenya",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-6 md:px-12 bg-[#222]">
      <div className="max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-[#FF5A1F]" />
            <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
              Client Voices
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight mb-16">
            What Our Clients Say
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 80}>
              <div className="bg-[#0A0A0A] p-10 md:p-12 h-full flex flex-col">
                <div className="text-6xl font-serif text-[#FF5A1F] leading-[0.5] mb-7">&ldquo;</div>
                <p className="text-[17px] font-light leading-[1.75] text-white/80 flex-1 mb-9">
                  {t.quote}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#222] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white/30" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 20 20">
                      <circle cx="10" cy="7" r="4"/><path d="M2 17c0-4 3.6-7 8-7s8 3 8 7"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[15px] font-bold">{t.name}</div>
                    <div className="text-xs text-white/40 tracking-wide mt-0.5">{t.role}</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
