import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/siteData';

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const avgRating = useMemo(() => {
    const total = CLIENT_REVIEWS.reduce((sum, r) => sum + r.rating, 0);
    return (total / CLIENT_REVIEWS.length).toFixed(1);
  }, []);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : 360;
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="reviews"
      className="border-t border-white/10 bg-[#090b1d]/85 py-20 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-[#ff5f8f]">Client Outcomes</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white">
              What our enterprise partners say
            </h2>
            <div className="mt-2.5 flex items-center gap-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={15} fill="currentColor" />
                ))}
              </div>
              <span className="font-mono-num font-semibold text-white">{avgRating}/5</span>
              <span className="text-slate-400">
                across {CLIENT_REVIEWS.length} client delivery reviews
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous client review"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#ff0a5c] hover:text-[#ff5f8f] cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next client review"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#ff0a5c] hover:text-[#ff5f8f] cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Client testimonials carousel"
          data-paused={isPaused}
          className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory"
        >
          {CLIENT_REVIEWS.map((review) => {
            const initials = review.name
              .split(' ')
              .map((part) => part[0])
              .join('');

            return (
              <article
                key={review.id}
                className="snap-start flex w-[min(350px,85vw)] shrink-0 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={15}
                        fill={n <= review.rating ? 'currentColor' : 'none'}
                        className={n <= review.rating ? 'text-amber-400' : 'text-slate-600'}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: review.accentColor }}
                    aria-hidden="true"
                  >
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{review.name}</div>
                    <div className="text-xs text-slate-400">
                      {review.role}, {review.company}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
