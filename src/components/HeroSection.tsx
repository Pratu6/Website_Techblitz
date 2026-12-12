import { useEffect, useState } from 'react';
import { ArrowRight, Layers, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_METRICS, SERVICES, type ServiceCategoryId } from '../data/siteData';

interface HeroSectionProps {
  onExploreServices: () => void;
  onContactClick: () => void;
  onSelectServiceCategory: (categoryId: ServiceCategoryId) => void;
}

const CAPABILITY_HIGHLIGHTS: {
  id: ServiceCategoryId;
  label: string;
  headline: string;
  detail: string;
}[] = [
  {
    id: 'svc-web',
    label: 'Web & Mobile Engineering',
    headline: 'High-throughput React, Node.js, and Flutter systems',
    detail: 'Architected with clean APIs, component libraries, and sub-second page transitions.',
  },
  {
    id: 'svc-cloud',
    label: 'Cloud & DevOps',
    headline: 'Automated Kubernetes clusters and zero-downtime CI/CD',
    detail: 'Terraform-managed AWS and Azure infrastructure with 99.95% production availability.',
  },
  {
    id: 'svc-data',
    label: 'Data & Applied AI',
    headline: 'Audited ETL pipelines, BI reporting, and grounded LLM assistants',
    detail: 'Connect operational data directly to executive dashboards and automated workflows.',
  },
  {
    id: 'svc-bpo',
    label: 'Managed BPO Desks',
    headline: '24/7 customer operations and L1/L2 technical help desks',
    detail: 'SLA-backed coverage with CRM ticketing, QA audits, and continuous CSAT tracking.',
  },
];

export function HeroSection({
  onExploreServices,
  onContactClick,
  onSelectServiceCategory,
}: HeroSectionProps) {
  const [counts, setCounts] = useState<number[]>(HERO_METRICS.map(() => 0));
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCounts(HERO_METRICS.map((m) => m.value));
      return;
    }

    let frame = 0;
    const totalFrames = 36;
    let rafId = 0;

    const step = () => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(HERO_METRICS.map((m) => Math.round(m.value * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveHighlightIdx((prev) => (prev + 1) % CAPABILITY_HIGHLIGHTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentHighlight = CAPABILITY_HIGHLIGHTS[activeHighlightIdx];
  const matchedService = SERVICES.find((s) => s.id === currentHighlight.id);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between bg-transparent pt-28 pb-0"
    >
      {/* Transparent Hero Content Floating Over Fixed Campus Wallpaper */}
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-6 py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Primary Statement & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-[#ff4d85]">
              Enterprise Engineering · Cloud Operations · Applied AI
            </p>

            <h1 className="font-display mt-4 text-[clamp(2.3rem,4.4vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white">
              Scalable IT Solutions,{' '}
              <span className="amdocs-gradient-text">Cloud Infrastructure</span> &amp; AI for Modern
              Enterprises
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
              From product engineering and multi-cloud operations to data intelligence and 24/7 BPO
              support — TechBlitz delivers accountable technical execution over transparent,
              SLA-backed delivery models.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreServices}
                className="btn-accent inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff0a5c]"
              >
                <span>Explore Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="glass-panel rounded-lg px-7 py-3.5 text-sm font-semibold text-slate-900 dark:text-white transition-colors hover:border-[#ff0a5c]/60 hover:text-[#ff0a5c] dark:hover:text-[#ff5f8f] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule Discovery Call
              </button>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Frosted Glass Capability Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-900/10 dark:border-white/10 pb-4">
                <span className="text-xs font-semibold tracking-wide text-[#ff0a5c] dark:text-[#ff5f8f]">
                  Interactive Practice Preview
                </span>
                <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  0{activeHighlightIdx + 1} / 0{CAPABILITY_HIGHLIGHTS.length}
                </span>
              </div>

              {/* Switcher Tabs */}
              <div className="mt-4 grid grid-cols-2 gap-1.5">
                {CAPABILITY_HIGHLIGHTS.map((item, idx) => {
                  const isActive = idx === activeHighlightIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveHighlightIdx(idx)}
                      className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer truncate ${
                        isActive
                          ? 'bg-[#ff0a5c] text-white'
                          : 'bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-900/10 dark:hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Preview Body */}
              <div className="mt-5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/45 dark:bg-black/25 p-5">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {currentHighlight.headline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {currentHighlight.detail}
                </p>

                {matchedService && (
                  <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {matchedService.stack.join(' · ')}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onSelectServiceCategory(currentHighlight.id);
                    onExploreServices();
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff0a5c] dark:text-[#ff5f8f] hover:underline cursor-pointer"
                >
                  <span>Inspect {currentHighlight.label}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>

              {/* Execution Pillars */}
              <div className="mt-5 grid grid-cols-3 gap-2 pt-1 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Zap size={14} className="text-[#ff0a5c] shrink-0" aria-hidden="true" />
                  <span className="truncate">Rapid Sprints</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Layers size={14} className="text-violet-500 shrink-0" aria-hidden="true" />
                  <span className="truncate">Multi-Cloud</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0" aria-hidden="true" />
                  <span className="truncate">Hardened SLA</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width 4-column translucent KPI strip anchored to hero bottom */}
      <div className="border-y border-slate-900/10 dark:border-white/10 bg-white/55 dark:bg-[#070918]/55 backdrop-blur-xl">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-900/10 dark:divide-white/10 md:grid-cols-4">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.key}
              className="group px-6 py-7 text-center transition-colors hover:bg-white/30 dark:hover:bg-white/[0.04]"
            >
              <div className="font-display font-mono-num text-3xl font-bold text-[#ff0a5c] sm:text-4xl">
                {counts[idx]}
                {metric.suffix}
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
