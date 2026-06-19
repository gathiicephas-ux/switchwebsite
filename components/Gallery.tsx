"use client";
import Image from "next/image";
import { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";

const images = [
  { src: "/images/9A7A2636.jpg", alt: "Conference event" },
  { src: "/images/LEW_1428.jpg", alt: "Panel discussion" },
  { src: "/images/GRAD6749.jpg", alt: "Gala event" },
  { src: "/images/DSC_4527.JPG", alt: "Corporate event" },
  { src: "/images/9A7A2809.jpg", alt: "Summit" },
  { src: "/images/KEHL045.jpg", alt: "Exhibition" },
  { src: "/images/IMG_7851.jpg", alt: "Brand activation" },
  { src: "/images/9A7A2979.jpg", alt: "Production" },
  { src: "/images/KEHL072.jpg", alt: "Corporate" },
  { src: "/images/DSC_4536.JPG", alt: "Event" },
  { src: "/images/IMG_5718.jpg", alt: "Activation" },
  { src: "/images/9A7A3040.jpg", alt: "Roadshow" },
  { src: "/images/IMG_9836.jpg", alt: "Conference" },
  { src: "/images/KEHL131.jpg", alt: "Exhibition" },
  { src: "/images/IMG_4704.jpg", alt: "Event production" },
  { src: "/images/DSC_9644_ed copy.jpg", alt: "Brand event" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="pt-28 pb-0 bg-[#0A0A0A]">
      <div className="px-6 md:px-12 max-w-[1400px] mx-auto mb-16">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-[#FF5A1F]" />
            <span className="text-[#FF5A1F] text-[11px] font-bold tracking-[4px] uppercase">
              Our Work in Action
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h2 className="text-[clamp(32px,4vw,64px)] font-black leading-[1.05] tracking-tight">
            Moments That<br />Moved People
          </h2>
        </RevealOnScroll>
      </div>

      {/* Masonry */}
      <div
        style={{ columns: "4", columnGap: "3px" }}
        className="[column-count:2] sm:[column-count:3] lg:[column-count:4]"
      >
        {images.map((img, i) => (
          <RevealOnScroll key={img.src} delay={i * 30}>
            <button
              className="break-inside-avoid block w-full mb-[3px] overflow-hidden relative group focus:outline-none"
              onClick={() => setLightbox(img.src)}
              aria-label={`View ${img.alt}`}
            >
              <div className="relative w-full" style={{ aspectRatio: i % 3 === 0 ? "4/5" : "4/3" }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover brightness-85 group-hover:brightness-55 group-hover:scale-105 transition-all duration-500"
                  sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 border-2 border-white flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 20 20">
                      <path d="M10 4v12M4 10h12"/>
                    </svg>
                  </div>
                </div>
              </div>
            </button>
          </RevealOnScroll>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-8 text-4xl text-white/70 hover:text-white leading-none"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            &times;
          </button>
          <div className="relative max-w-[90vw] max-h-[90vh] w-full h-full">
            <Image
              src={lightbox}
              alt="Gallery image"
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
        </div>
      )}
    </section>
  );
}
