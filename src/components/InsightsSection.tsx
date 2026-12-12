import { ArrowRight, X } from 'lucide-react';
import { INSIGHTS, type InsightItem } from '../data/siteData';

interface InsightsSectionProps {
  activeInsightId: string | null;
  onSelectInsight: (id: string | null) => void;
  onRequestInsightFollowup: (serviceName: string, note: string) => void;
}

export function InsightsSection({
  activeInsightId,
  onSelectInsight,
  onRequestInsightFollowup,
}: InsightsSectionProps) {
  const activeInsight: InsightItem | undefined = INSIGHTS.find((i) => i.id === activeInsightId);

  return (
    <section
      id="insights"
      className="border-y border-slate-900/10 dark:border-white/10 bg-white/35 dark:bg-[#0b0e24]/45 py-24 backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#ff0a5c] dark:text-[#ff5f8f]">Knowledge Hub</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            TechBlitz Insights
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Engineering field notes, architecture clinics, and cloud cost benchmarks from our
            delivery teams.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {INSIGHTS.map((item) => {
            const isSelected = activeInsightId === item.id;
            return (
              <article
                key={item.id}
                id={item.anchor}
                className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-8 ${
                  isSelected ? 'ring-1 ring-[#ff0a5c]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-num font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">
                      {item.number}
                    </span>
                    <span>{item.category}</span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-900/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectInsight(isSelected ? null : item.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f] hover:underline cursor-pointer"
                  >
                    <span>{isSelected ? 'Close briefing' : item.actionLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Briefing Preview Panel */}
        {activeInsight && (
          <div className="glass-panel mt-8 rounded-2xl p-7 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-900/10 dark:border-white/10 pb-5">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeInsight.category} · {activeInsight.scheduleOrMeta}
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  Featured {activeInsight.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectInsight(null)}
                aria-label="Close briefing panel"
                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {activeInsight.highlights.map((headline, idx) => (
                <div
                  key={headline}
                  className="flex flex-col justify-between rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/40 dark:bg-white/5 p-5"
                >
                  <div>
                    <span className="font-mono-num text-xs font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">
                      0{idx + 1}
                    </span>
                    <p className="mt-2 text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                      {headline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestInsightFollowup(
                        activeInsight.prefillService,
                        `Please share access or briefing details for: "${headline}".`
                      )
                    }
                    className="mt-5 w-fit text-xs font-semibold text-[#ff0a5c] dark:text-[#ff5f8f] hover:underline cursor-pointer"
                  >
                    Request copy / RSVP →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
