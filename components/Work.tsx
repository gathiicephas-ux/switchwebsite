"use client";
import Image from "next/image";
import { useRef } from "react";
import RevealOnScroll from "./RevealOnScroll";

const projects = [
  {
    client: "Microsoft East Africa",
    title: "Annual Partner Summit & Awards",
    meta: "Nairobi · 800+ Attendees · Full AV Production",
    img: "/images/LEW_1428.jpg",
  },
  {
    client: "Corporate Gala",
    title: "Black-tie Awards Ceremony & Gala Dinner",
    meta: "Nairobi · 500+ Guests · Stage Design + AV",
    img: "/images/9A7A2531.jpg",
  },
  {
    client: "German Embassy Nairobi",
    title: "Official Diplomatic Reception",
    meta: "Nairobi · Protocol Event · Diplomatic Setting",
    img: "/images/DSC_4527.JPG",
  },
  {
    client: "Brand Activation",
    title: "National Consumer Roadshow",
    meta: "10 Cities · 50,000+ Consumers Reached",
    img: "/images/IMG_9835.jpg",
  },
  {
    client: "AA Kenya",
    title: "Annual Conference & Exhibition",
    meta: "KICC Nairobi · 1,200 Delegates · 3 Days",
    img: "/images/9A7A2809.jpg",
  },
  {
    client: "Product Launch",
    title: "National Product Launch Event",
    meta: "Nairobi · Media & VIP · Full Production",
    img: "/images/IMG_7851.jpg",
  },
];

export default function Work() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    isDown.current = true;
    startX.current = e.pageX - (scrollRef.current?.offsetLeft ?? 0);
    scrollLeft.current = scrollRef.current?.scrollLeft ?? 0;
    if (scrollRef.current) scrollRef.current.style.cursor = "grabbing";
  };
  const onMouseUp = () => {
    isDown.current = false;
    if (scrollRef.current) scrollRef.current.style.cursor = "grab";
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current.offsetLeft ?? 0);
    scrollRef.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.5;
  };

  return (
    <section id="work" className="pt-28 pb-0 bg-[#0A0A0A] overflow-hidden">
      <div className="px-6 md:px-12 max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-[#FF5A1F]" />
            <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
              Featured Work
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight mb-16">
            Projects That Defined<br />the Standard
          </h2>
        </RevealOnScroll>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-0.5 overflow-x-auto scrollbar-hide pb-28 pl-6 md:pl-12 cursor-grab select-none"
        style={{ scrollSnapType: "x mandatory" }}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseUp}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        {projects.map((p) => (
          <div
            key={p.title}
            className="flex-none w-[320px] md:w-[460px] h-[420px] md:h-[560px] relative overflow-hidden group"
            style={{ scrollSnapAlign: "start" }}
          >
            <Image
              src={p.img}
              alt={p.title}
              fill
              className="object-cover brightness-65 group-hover:brightness-45 group-hover:scale-105 transition-all duration-700"
              sizes="460px"
              draggable={false}
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 bg-gradient-to-t from-[#0A0A0A]/95 to-transparent translate-y-14 group-hover:translate-y-0 transition-transform duration-400">
              <div className="text-[11px] font-bold tracking-[3px] uppercase text-[#FF5A1F] mb-3">
                {p.client}
              </div>
              <div className="text-xl md:text-2xl font-extrabold tracking-tight leading-[1.2] mb-3">
                {p.title}
              </div>
              <div className="text-sm text-white/55 leading-relaxed">{p.meta}</div>
              <div className="mt-5 flex items-center gap-2 text-[11px] font-bold tracking-[2px] uppercase text-[#FF5A1F]">
                View Project
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4"/></svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
