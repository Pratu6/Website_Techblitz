import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { INSIGHTS, SERVICES, type ServiceCategoryId } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onSelectServiceCategory: (categoryId: ServiceCategoryId) => void;
  onSelectInsight: (insightId: string) => void;
}

export function Navbar({ onSelectServiceCategory, onSelectInsight }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'services' | 'insights' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('home');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'insights', 'careers', 'about', 'reviews', 'contact'];
    const handleScroll = () => {
      let current = 'home';
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveNav(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpToSection = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 backdrop-blur-xl"
      style={{ backgroundColor: 'var(--nav-bg)' }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5 lg:px-10">
        {/* Zone 1: Technical Cartoon Mascot + Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jumpToSection('home');
          }}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff0a5c] rounded"
        >
          <BrandLogo size={36} />
        </a>

        {/* Zone 2: Primary Navigation + Amdocs-style Dropdown Sub-options */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {/* Services with sub-options */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'services'}
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className={`flex items-center gap-1 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff0a5c] rounded ${
                activeNav === 'services' ? 'text-[#ff4d85]' : 'text-slate-200 hover:text-white'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-150 ${
                  openMenu === 'services' ? 'rotate-180 text-[#ff4d85]' : ''
                }`}
              />
            </button>

            {openMenu === 'services' && (
              <div className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[560px]">
                <div className="rounded-xl border border-white/15 bg-[#0b0e24]/95 p-4 shadow-2xl backdrop-blur-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 px-2">
                    <span className="text-xs font-medium text-slate-400">
                      Enterprise Delivery Capabilities
                    </span>
                    <button
                      type="button"
                      onClick={() => jumpToSection('services')}
                      className="text-xs font-semibold text-[#ff4d85] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View all categories
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          onSelectServiceCategory(svc.id);
                          jumpToSection('services');
                        }}
                        className="group rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/8 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#ff4d85]">
                          <span className="font-mono-num text-xs text-slate-400">{svc.number}</span>
                          <span>{svc.title}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                          {svc.shortDesc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Insights with sub-options */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('insights')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'insights'}
              onClick={() => setOpenMenu(openMenu === 'insights' ? null : 'insights')}
              className={`flex items-center gap-1 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff0a5c] rounded ${
                activeNav === 'insights' ? 'text-[#ff4d85]' : 'text-slate-200 hover:text-white'
              }`}
            >
              <span>Insights</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-150 ${
                  openMenu === 'insights' ? 'rotate-180 text-[#ff4d85]' : ''
                }`}
              />
            </button>

            {openMenu === 'insights' && (
              <div className="absolute left-0 top-full pt-3 w-[320px]">
                <div className="rounded-xl border border-white/15 bg-[#0b0e24]/95 p-3 shadow-2xl backdrop-blur-2xl">
                  <div className="mb-2 border-b border-white/10 px-2 pb-2 text-xs font-medium text-slate-400">
                    Research &amp; Briefings
                  </div>
                  <div className="space-y-1">
                    {INSIGHTS.map((ins) => (
                      <button
                        key={ins.id}
                        type="button"
                        onClick={() => {
                          onSelectInsight(ins.id);
                          jumpToSection('insights');
                        }}
                        className="group block w-full rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/8 cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-white group-hover:text-[#ff4d85]">
                          {ins.title}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                          {ins.category}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="#careers"
            onClick={(e) => {
              e.preventDefault();
              jumpToSection('careers');
            }}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4 ${
              activeNav === 'careers' ? 'text-[#ff4d85]' : 'text-slate-200 hover:text-white'
            }`}
          >
            Careers
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              jumpToSection('about');
            }}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4 ${
              activeNav === 'about' ? 'text-[#ff4d85]' : 'text-slate-200 hover:text-white'
            }`}
          >
            About
          </a>

          <a
            href="#reviews"
            onClick={(e) => {
              e.preventDefault();
              jumpToSection('reviews');
            }}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4 ${
              activeNav === 'reviews' ? 'text-[#ff4d85]' : 'text-slate-200 hover:text-white'
            }`}
          >
            Reviews
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              jumpToSection('contact');
            }}
            className="btn-accent hidden sm:inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden grid h-11 w-11 place-items-center rounded-lg border border-white/15 text-white hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#090b1d]/95 px-6 py-4 backdrop-blur-xl">
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-xs font-medium text-slate-400 mb-1.5">Services</p>
              <div className="grid grid-cols-1 gap-1 pl-2">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => {
                      onSelectServiceCategory(svc.id);
                      jumpToSection('services');
                    }}
                    className="py-2 text-left text-slate-200 hover:text-[#ff4d85] cursor-pointer"
                  >
                    {svc.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-3">
              <p className="text-xs font-medium text-slate-400 mb-1.5">Insights</p>
              <div className="grid grid-cols-3 gap-2 pl-2">
                {INSIGHTS.map((ins) => (
                  <button
                    key={ins.id}
                    type="button"
                    onClick={() => {
                      onSelectInsight(ins.id);
                      jumpToSection('insights');
                    }}
                    className="py-2 text-left text-slate-200 hover:text-[#ff4d85] cursor-pointer"
                  >
                    {ins.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-5 border-t border-white/10 pt-3">
              <a
                href="#careers"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('careers');
                }}
                className="py-1.5 text-slate-200 hover:text-[#ff4d85]"
              >
                Careers
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('about');
                }}
                className="py-1.5 text-slate-200 hover:text-[#ff4d85]"
              >
                About
              </a>
              <a
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('reviews');
                }}
                className="py-1.5 text-slate-200 hover:text-[#ff4d85]"
              >
                Reviews
              </a>
            </div>

            <button
              type="button"
              onClick={() => jumpToSection('contact')}
              className="btn-accent mt-2 w-full rounded-lg py-3 text-center text-sm font-semibold cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
