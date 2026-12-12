import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#070918]/95 text-slate-300 backdrop-blur-xl">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <BrandLogo size={32} />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
            Scalable IT engineering, cloud infrastructure, applied AI, and SLA-backed operations for
            modern enterprises.
          </p>
        </div>

        <div className="text-sm">
          <p className="font-semibold text-white">Quick links</p>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
            <a href="#services" className="hover:text-[#ff4d85] transition-colors">
              Services
            </a>
            <a href="#insights" className="hover:text-[#ff4d85] transition-colors">
              Insights
            </a>
            <a href="#careers" className="hover:text-[#ff4d85] transition-colors">
              Careers
            </a>
            <a href="#about" className="hover:text-[#ff4d85] transition-colors">
              About
            </a>
            <a href="#reviews" className="hover:text-[#ff4d85] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#ff4d85] transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Connect</p>
          <div className="mt-3 flex gap-3">
            <a
              href="#contact"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#ff0a5c] hover:text-[#ff4d85]"
            >
              in
            </a>
            <a
              href="#contact"
              aria-label="X"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#ff0a5c] hover:text-[#ff4d85]"
            >
              X
            </a>
            <a
              href="#contact"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#ff0a5c] hover:text-[#ff4d85]"
            >
              gh
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        © {year} TechBlitz Systems Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
