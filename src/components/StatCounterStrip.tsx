import { useEffect, useRef, useState } from 'react';

interface StatSpec {
  id: string;
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
  isTextValue?: string;
}

const STATS: StatSpec[] = [
  {
    id: 'tracks',
    target: 2,
    suffix: '',
    label: 'Core Skill Tracks',
    sublabel: 'English Communication + Computer Lab',
  },
  {
    id: 'practice',
    target: 100,
    suffix: '%',
    label: 'Hands-On Practice',
    sublabel: 'Live speaking & 1-to-1 PC exercises',
  },
  {
    id: 'stages',
    target: 3,
    suffix: '-Stage',
    label: 'Beginner to Job-Ready',
    sublabel: 'Basics to interview & office fluency',
  },
  {
    id: 'campus',
    target: 6,
    suffix: ' Days/Wk',
    label: 'Delhi Campus',
    sublabel: 'Morning, afternoon & evening batches',
  },
];

export function StatCounterStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCounts(STATS.map((s) => s.target));
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasAnimated) {
          setHasAnimated(true);
          const duration = 900;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCounts(STATS.map((s) => Math.round(s.target * eased)));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCounts(STATS.map((s) => s.target));
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={containerRef}
      aria-label="Institute Key Highlights"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, index) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between p-4 sm:p-5 rounded-xl bg-[#F9FAFB] border border-slate-200/90"
            >
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F2942] tabular-nums tracking-tight">
                {counts[index]}
                <span className="text-[#0D9488]">{stat.suffix}</span>
              </div>
              <div className="mt-2">
                <p className="text-sm sm:text-base font-bold text-[#0F2942]">{stat.label}</p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-snug">
                  {stat.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
