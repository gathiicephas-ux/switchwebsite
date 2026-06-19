const clients = [
  "Microsoft East Africa",
  "AA Kenya",
  "German Embassy",
  "Koroga Festival",
  "Government Events",
  "Corporate Kenya",
  "NGOs & Foundations",
  "Brand Activations",
  "Mama Ida Odinga Foundation",
  "Financial Sector",
];

export default function Marquee() {
  const doubled = [...clients, ...clients];
  return (
    <div className="bg-[#222] py-5 overflow-hidden">
      <div className="marquee-track flex gap-16 w-max">
        {doubled.map((c, i) => (
          <span
            key={i}
            className="text-xs font-bold tracking-[3px] uppercase text-white/40 whitespace-nowrap flex items-center gap-16 after:content-['✦'] after:text-[#FF5A1F] after:text-[10px]"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
