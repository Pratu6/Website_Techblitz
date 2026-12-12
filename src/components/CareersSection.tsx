import { useMemo, useState } from 'react';
import { Briefcase, Laptop, Search, TrendingUp, Users } from 'lucide-react';
import { CAREER_BENEFITS, OPEN_POSITIONS, type CareerBenefit } from '../data/siteData';

interface CareersSectionProps {
  onApplyRole: (roleTitle: string) => void;
}

function BenefitIcon({ iconKey }: { iconKey: CareerBenefit['iconKey'] }) {
  switch (iconKey) {
    case 'laptop':
      return <Laptop size={20} />;
    case 'briefcase':
      return <Briefcase size={20} />;
    case 'trending':
      return <TrendingUp size={20} />;
    case 'users':
      return <Users size={20} />;
  }
}

export function CareersSection({ onApplyRole }: CareersSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLoc, setSelectedLoc] = useState<string>('');
  const [selectedLevel, setSelectedLevel] = useState<string>('');
  const [selectedField, setSelectedField] = useState<string>('all');

  const fields = useMemo(
    () => Array.from(new Set(OPEN_POSITIONS.map((j) => j.field))),
    []
  );
  const locations = useMemo(
    () => Array.from(new Set(OPEN_POSITIONS.map((j) => j.location))),
    []
  );
  const levels = useMemo(
    () => Array.from(new Set(OPEN_POSITIONS.map((j) => j.experience))),
    []
  );

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPEN_POSITIONS.filter((job) => {
      if (selectedField !== 'all' && job.field !== selectedField) return false;
      if (selectedLoc && job.location !== selectedLoc) return false;
      if (selectedLevel && job.experience !== selectedLevel) return false;
      if (q && !`${job.title} ${job.field} ${job.summary}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [searchQuery, selectedLoc, selectedLevel, selectedField]);

  return (
    <section id="careers">
      {/* Amdocs-inspired Deep Violet-Plum Banner */}
      <div
        className="relative overflow-hidden border-b border-white/10 py-20"
        style={{
          background:
            'radial-gradient(circle at 82% 22%, rgba(255, 10, 92, 0.28), transparent 44%), linear-gradient(120deg, rgba(14, 9, 36, 0.92) 0%, rgba(42, 15, 74, 0.88) 58%, rgba(59, 18, 99, 0.86) 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-6">
          <p className="text-sm font-medium text-pink-300">Careers at TechBlitz</p>
          <h2 className="font-display mt-2 text-3xl font-bold leading-tight text-white sm:text-5xl">
            Build your career with us
          </h2>
          <p className="mt-4 max-w-2xl text-base text-purple-100/90 sm:text-lg">
            We hire freshers, principal engineers, and operations leads across hybrid and remote
            squads focused on durable engineering craft.
          </p>
          <a
            href="#openPositions"
            className="btn-accent mt-8 inline-flex items-center rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            See open positions
          </a>
        </div>
      </div>

      {/* Benefits + Open Roles */}
      <div className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_BENEFITS.map((benefit) => (
              <div key={benefit.id} className="glass-panel rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff0a5c]/12 text-[#ff0a5c] dark:text-[#ff5f8f]">
                  <BenefitIcon iconKey={benefit.iconKey} />
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div id="openPositions" className="mt-20" style={{ scrollMarginTop: '92px' }}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Open positions ({OPEN_POSITIONS.length})
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing {filteredJobs.length} of {OPEN_POSITIONS.length} roles
              </p>
            </div>

            {/* Filters */}
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search roles, e.g. DevOps"
                  aria-label="Search open roles"
                  className="glass-panel w-full rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#ff0a5c] focus:outline-none"
                />
              </div>

              <select
                value={selectedLoc}
                onChange={(e) => setSelectedLoc(e.target.value)}
                aria-label="Filter by work style"
                className="glass-panel rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#ff0a5c] focus:outline-none"
              >
                <option value="" className="bg-white dark:bg-[#0b0e24]">
                  All work styles
                </option>
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-white dark:bg-[#0b0e24]">
                    {loc}
                  </option>
                ))}
              </select>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                aria-label="Filter by experience level"
                className="glass-panel rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#ff0a5c] focus:outline-none"
              >
                <option value="" className="bg-white dark:bg-[#0b0e24]">
                  All experience levels
                </option>
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl} className="bg-white dark:bg-[#0b0e24]">
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* Field Segmented Tabs */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedField('all')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedField === 'all'
                    ? 'bg-[#ff0a5c] text-white'
                    : 'glass-panel text-slate-700 dark:text-slate-300 hover:border-[#ff0a5c]/50'
                }`}
              >
                All fields ({OPEN_POSITIONS.length})
              </button>
              {fields.map((field) => {
                const count = OPEN_POSITIONS.filter((j) => j.field === field).length;
                return (
                  <button
                    key={field}
                    type="button"
                    onClick={() => setSelectedField(field)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedField === field
                        ? 'bg-[#ff0a5c] text-white'
                        : 'glass-panel text-slate-700 dark:text-slate-300 hover:border-[#ff0a5c]/50'
                    }`}
                  >
                    {field} ({count})
                  </button>
                );
              })}
            </div>

            {/* Job Cards */}
            {filteredJobs.length === 0 ? (
              <div className="glass-panel mt-6 rounded-2xl p-10 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  No open positions match your current filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedLoc('');
                    setSelectedLevel('');
                    setSelectedField('all');
                  }}
                  className="mt-3 text-sm font-semibold text-[#ff0a5c] hover:underline cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredJobs.map((job) => (
                  <article
                    key={job.id}
                    className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#ff0a5c] dark:text-[#ff5f8f]">
                        {job.field} · {job.location} · {job.experience}
                      </p>
                      <h4 className="font-display mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
                        {job.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {job.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onApplyRole(job.title)}
                      className="mt-6 w-full rounded-lg border border-slate-900/15 dark:border-white/15 py-2.5 text-sm font-semibold text-slate-900 dark:text-white transition-colors hover:border-[#ff0a5c] hover:text-[#ff0a5c] dark:hover:text-[#ff5f8f] cursor-pointer"
                    >
                      Apply now
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
