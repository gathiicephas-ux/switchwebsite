const services = [
  "Experiential Marketing",
  "Corporate Events",
  "Brand Activations",
  "Exhibitions",
  "Hybrid Events",
  "AV Production",
];

const company = ["About Us", "Our Work", "Gallery", "Testimonials", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-[#222] pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black tracking-tight mb-5">
              SWITCH<span className="text-[#FF5A1F]">.</span>
            </div>
            <p className="text-sm text-white/40 leading-[1.75] max-w-[280px] mb-7">
              Africa&apos;s premier experiential events and brand activation agency. We create experiences people never forget.
            </p>
            <div className="flex gap-3">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/switchtheagency"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-white/[0.06] flex items-center justify-center hover:bg-[#FF5A1F] transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="white" strokeWidth="2"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="white" strokeWidth="2"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-white/[0.06] flex items-center justify-center hover:bg-[#FF5A1F] transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-white" strokeWidth={2}>
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://www.facebook.com/switchtheagency"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-white/[0.06] flex items-center justify-center hover:bg-[#FF5A1F] transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="#"
                aria-label="X (Twitter)"
                className="w-10 h-10 bg-white/[0.06] flex items-center justify-center hover:bg-[#FF5A1F] transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-white" strokeWidth={2}>
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/30 mb-5">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-white/60 hover:text-[#FF5A1F] transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/30 mb-5">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {company.map((c) => (
                <li key={c}>
                  <a
                    href={`#${c.toLowerCase().replace(/ /g, "")}`}
                    className="text-sm text-white/60 hover:text-[#FF5A1F] transition-colors"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/30 mb-5">Contact</h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href="tel:+254728702369" className="text-sm text-white/60 hover:text-[#FF5A1F] transition-colors">
                  +254 728 702 369
                </a>
              </li>
              <li>
                <a href="mailto:cephas@switchtheagency.co.ke" className="text-sm text-white/60 hover:text-[#FF5A1F] transition-colors">
                  cephas@switchtheagency.co.ke
                </a>
              </li>
              <li className="text-sm text-white/60">Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.07] pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[13px] text-white/30">
            © {new Date().getFullYear()} Switch Experiential Events. All rights reserved.
          </span>
          <span className="text-[13px] text-white/30">Nairobi · Kenya</span>
        </div>
      </div>
    </footer>
  );
}
