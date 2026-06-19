"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import RevealOnScroll from "./RevealOnScroll";

const stats = [
  { num: 1000, suffix: "+", label: "Events Delivered" },
  { num: 500, suffix: "K+", label: "Attendees Reached" },
  { num: 50, suffix: "+", label: "Corporate Clients" },
  { num: 10, suffix: "+", label: "Years Experience" },
];

function Counter({ num, suffix }: { num: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 2000;
          const start = performance.now();
          const update = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * num) + suffix;
            if (p < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [num, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image */}
        <RevealOnScroll>
          <div className="relative h-[480px] md:h-[600px] overflow-hidden group">
            <Image
              src="/images/9A7A2477.jpg"
              alt="Switch Events premium production"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-8 right-[-12px] bg-[#FF5A1F] px-8 py-6 text-xs font-bold tracking-[2px] uppercase">
              Est. 2014 · Nairobi, Kenya
            </div>
          </div>
        </RevealOnScroll>

        {/* Text */}
        <div>
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-6 h-px bg-[#FF5A1F]" />
              <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
                Who We Are
              </span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight mb-6">
              Africa&apos;s Most Trusted Event Production Partner
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={160}>
            <p className="text-white/60 text-[17px] leading-[1.75] mb-5">
              Switch Experiential Events is Kenya&apos;s leading experiential
              marketing and event production agency. We specialise in creating
              immersive, memorable, and measurable brand experiences — from
              intimate corporate gatherings to large-scale multi-city roadshows
              and hybrid digital events.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={220}>
            <p className="text-white/60 text-[17px] leading-[1.75]">
              Our multidisciplinary team combines strategic thinking, world-class
              production, and cutting-edge technology to deliver events that move
              people — and move the needle for your business.
            </p>
          </RevealOnScroll>

          {/* Stats */}
          <RevealOnScroll delay={300}>
            <div className="grid grid-cols-2 gap-0.5 mt-12">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#222] px-8 py-9">
                  <div className="text-[48px] font-black leading-none tracking-tight text-[#FF5A1F] mb-2">
                    <Counter num={s.num} suffix={s.suffix} />
                  </div>
                  <div className="text-xs font-bold tracking-[1px] uppercase text-white/50">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
