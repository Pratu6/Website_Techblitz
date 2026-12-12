import { useMemo, useState } from 'react';
import { Check, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type ServiceCategoryId, type ServiceLine } from '../data/siteData';
import { ServiceArtwork } from './ServiceArtwork';

interface ServicesSectionProps {
  selectedCategory: 'all' | ServiceCategoryId;
  onSelectCategory: (cat: 'all' | ServiceCategoryId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onRequestService: (serviceTitle: string, subServices: string[]) => void;
}

function ServiceVisualPanel({ svc }: { svc: ServiceLine }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="relative flex min-h-[240px] w-full flex-col justify-end overflow-hidden md:w-[40%] shrink-0"
      style={{ background: svc.gradient }}
    >
      {!imgFailed ? (
        <img
          src={svc.imageSrc}
          alt={svc.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <ServiceArtwork iconKey={svc.iconKey} />
        </div>
      )}

      {/* Measured contrast scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 9, 24, 0.16) 0%, rgba(7, 9, 24, 0.48) 55%, rgba(7, 9, 24, 0.88) 100%)',
        }}
      />

      <div className="relative z-10 p-6">
        <span className="font-mono-num text-xs font-semibold tracking-widest text-pink-300">
          {svc.number} / PRACTICE
        </span>
        <p className="font-display mt-1 text-lg font-bold text-white">{svc.title}</p>
      </div>
    </div>
  );
}

export function ServicesSection({
  selectedCategory,
  onSelectCategory,
  theme,
  onToggleTheme,
  onRequestService,
}: ServicesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubs, setSelectedSubs] = useState<Set<string>>(new Set());

  const totalSubServices = useMemo(
    () => SERVICES.reduce((sum, svc) => sum + svc.items.length, 0),
    []
  );

  const activeCategoryObj = useMemo(
    () => SERVICES.find((s) => s.id === selectedCategory) ?? null,
    [selectedCategory]
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchesCat = selectedCategory === 'all' || svc.id === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        svc.title,
        svc.summary,
        svc.stack.join(' '),
        svc.items.map((i) => `${i.name} ${i.detail}`).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const toggleSubService = (svcId: ServiceCategoryId, itemName: string) => {
    const key = `${svcId}|${itemName}`;
    setSelectedSubs((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <section
      id="services"
      className="bg-white/40 dark:bg-[#070918]/55 py-24 backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#ff0a5c] dark:text-[#ff5f8f]">
              Capabilities &amp; Delivery
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Services by category
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-700 dark:text-slate-300">
              Select a single practice or combine capabilities. Every engagement includes a written
              scope, a named technical lead, and weekly milestone reporting.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="glass-panel inline-flex w-fit items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer hover:border-[#ff0a5c]/50"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'dark' ? 'Light Surface' : 'Dark Wallpaper'}</span>
          </button>
        </div>

        {/* Category Segmented Bar + Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Service categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/55 dark:bg-white/5 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#ff0a5c] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10'
              }`}
            >
              All ({totalSubServices})
            </button>
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === svc.id}
                onClick={() => onSelectCategory(svc.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === svc.id
                    ? 'bg-[#ff0a5c] text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10'
                }`}
              >
                {svc.title} ({svc.items.length})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. Kubernetes, React..."
              aria-label="Search services"
              className="glass-panel w-full rounded-lg py-2.5 pl-10 pr-9 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#ff0a5c] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear service search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Sub-service quick selector buttons when a category is selected */}
        {activeCategoryObj && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
              Quick select:
            </span>
            {activeCategoryObj.items.map((item) => {
              const isSelected = selectedSubs.has(`${activeCategoryObj.id}|${item.name}`);
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => toggleSubService(activeCategoryObj.id, item.name)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#ff0a5c] bg-[#ff0a5c]/15 text-[#ff0a5c] dark:text-[#ff5f8f]'
                      : 'border-slate-900/15 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-[#ff0a5c]/50'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Result Status Line */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <p>
            Showing {filteredServices.length} of {SERVICES.length} categories
            {selectedSubs.size > 0
              ? ` · ${selectedSubs.size} sub-service${selectedSubs.size > 1 ? 's' : ''} selected`
              : ' · Click any sub-service below to add it to your inquiry'}
          </p>
          {selectedSubs.size > 0 && (
            <button
              type="button"
              onClick={() => setSelectedSubs(new Set())}
              className="font-medium text-[#ff0a5c] dark:text-[#ff5f8f] hover:underline cursor-pointer"
            >
              Clear selection
            </button>
          )}
        </div>

        {/* Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="glass-panel mt-8 rounded-2xl p-12 text-center">
            <p className="text-base font-medium text-slate-700 dark:text-slate-200">
              No services match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="mt-4 text-sm font-semibold text-[#ff0a5c] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((svc, idx) => {
                const pickedInThis = svc.items
                  .map((i) => i.name)
                  .filter((name) => selectedSubs.has(`${svc.id}|${name}`));

                return (
                  <motion.article
                    key={svc.id}
                    id={svc.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`group glass-panel overflow-hidden rounded-2xl flex flex-col md:items-stretch ${
                      idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
                    }`}
                  >
                    <ServiceVisualPanel svc={svc} />

                    {/* Details & Interactive Sub-services */}
                    <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {svc.number}. {svc.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {svc.summary}
                        </p>

                        <ul className="mt-5 space-y-1.5">
                          {svc.items.map((item) => {
                            const key = `${svc.id}|${item.name}`;
                            const active = selectedSubs.has(key);
                            return (
                              <li key={item.name}>
                                <button
                                  type="button"
                                  onClick={() => toggleSubService(svc.id, item.name)}
                                  className={`flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#ff0a5c]/10 ring-1 ring-[#ff0a5c]/50 text-slate-900 dark:text-white'
                                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5'
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                      active
                                        ? 'border-[#ff0a5c] bg-[#ff0a5c] text-white'
                                        : 'border-slate-400/50 dark:border-slate-500'
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {active && <Check size={11} strokeWidth={3} />}
                                  </span>
                                  <span>
                                    <strong className="font-semibold text-slate-900 dark:text-white">
                                      {item.name}:
                                    </strong>{' '}
                                    {item.detail}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10 dark:border-white/10 pt-5">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {svc.stack.join(' · ')}
                        </p>

                        <button
                          type="button"
                          onClick={() => onRequestService(svc.title, pickedInThis)}
                          className="btn-accent rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {pickedInThis.length > 0
                            ? `Request ${pickedInThis.length} selected`
                            : 'Request this service'}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
