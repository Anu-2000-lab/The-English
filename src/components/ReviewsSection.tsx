import { useEffect, useRef } from 'react';
import { STUDENT_REVIEWS } from '../data/instituteData';

export function ReviewsSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll('.review-reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    cards.forEach((card, index) => {
      (card as HTMLElement).style.transitionDelay = `${index * 70}ms`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="reviews"
      className="py-16 sm:py-20 bg-[#F9FAFB] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0D9488] tracking-wide">
              Delhi Student Outcomes
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F2942] tracking-tight">
              Stories of Spoken Fluency &amp; Workplace Confidence
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Hear from students, recent graduates, and working professionals across Delhi who
              built practical communication and computer skills at our institute.
            </p>
          </div>
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {STUDENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="review-reveal reveal-item bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 text-xs">
                  <span className="font-medium text-[#0D9488]">{review.course}</span>
                  <span className="font-mono text-slate-500">{review.outcome}</span>
                </div>

                <blockquote className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg bg-[#0F2942] text-white font-display font-bold text-sm flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {review.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F2942]">{review.name}</p>
                    <p className="text-xs text-slate-500">
                      {review.role}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {review.locality}
                    </p>
                  </div>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
