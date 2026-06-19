"use client";
export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/9A7A2531.jpg"
        style={{ willChange: "transform" }}
      >
        <source src="/images/switch 2.mp4" type="video/mp4" />
        <source src="/images/Facebook.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A]/88 via-[#0A0A0A]/55 to-[#0A0A0A]/72" />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 max-w-5xl">
        {/* Tag */}
        <div className="hero-fade hero-fade-1 flex items-center gap-3 mb-8">
          <span className="w-8 h-px bg-[#FF5A1F]" />
          <span className="text-[#FF5A1F] text-xs font-bold tracking-[3px] uppercase">
            Experiential Events Agency
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(48px,7vw,108px)] font-black leading-[1.0] tracking-tight mb-8">
          <span className="hero-line"><span>We Create</span></span>
          <span className="hero-line"><span>Experiences</span></span>
          <span className="hero-line">
            <span>
              People{" "}
              <em className="not-italic text-[#FF5A1F]">Never</em>
            </span>
          </span>
          <span className="hero-line"><span>Forget.</span></span>
        </h1>

        {/* Subheadline */}
        <p className="hero-fade hero-fade-2 text-white/65 text-base md:text-lg leading-relaxed mb-12 max-w-lg">
          Corporate Events · Brand Activations · Exhibitions
          <br />
          Conferences · Hybrid Events · Across Africa.
        </p>

        {/* CTAs */}
        <div className="hero-fade hero-fade-3 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-[#FF5A1F] text-white px-9 py-5 text-sm font-bold tracking-wide hover:bg-[#e04d15] transition-colors duration-200 group"
          >
            Let&apos;s Build Your Next Event
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-3 text-white text-sm font-semibold tracking-wide border-b border-white/30 pb-0.5 hover:border-[#FF5A1F] hover:gap-4 transition-all duration-200"
          >
            View Our Work
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4"/></svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-6 md:left-12 z-10 flex items-center gap-3 text-[11px] tracking-[3px] uppercase text-white/40">
        <span className="w-14 h-px bg-white/40" />
        Scroll
      </div>
    </section>
  );
}
