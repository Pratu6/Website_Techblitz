import { ABOUT_METRICS, COMPANY_VALUES } from '../data/siteData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-y border-slate-900/10 dark:border-white/10 bg-white/35 dark:bg-[#0b0e24]/45 py-24 backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-medium text-[#ff0a5c] dark:text-[#ff5f8f]">About Us</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Built by engineers, run for measurable outcomes.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            TechBlitz Systems partners with growth-stage startups and global enterprises to ship
            resilient software, operate multi-cloud infrastructure, automate data workflows, and
            scale customer operations with verifiable SLAs.
          </p>

          {/* Clean hairline-divided principles list (no nested card-inside-card clutter) */}
          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-900/10 dark:border-white/10 pt-8 sm:grid-cols-2">
            {COMPANY_VALUES.map((val) => (
              <div key={val.title}>
                <dt className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {val.title}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {val.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {ABOUT_METRICS.map((metric) => (
            <div key={metric.label} className="glass-panel rounded-2xl p-8 text-center">
              <div className="font-display font-mono-num text-3xl font-bold amdocs-gradient-text sm:text-4xl">
                {metric.value}
              </div>
              <p className="mt-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
