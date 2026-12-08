import { useEffect, useRef } from 'react';
import { LEARNING_PATH_STEPS } from '../data/instituteData';

export function WhyLearnBoth() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll('.bento-reveal'));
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

    items.forEach((item, index) => {
      (item as HTMLElement).style.transitionDelay = `${index * 70}ms`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-both"
      className="py-16 sm:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0D9488] tracking-wide">
            The Dual-Track Advantage
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F2942] tracking-tight">
            Why Learn Both English &amp; Computers Here
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Modern employers in Delhi look for candidates who can both build the spreadsheet and
            explain it clearly in a meeting. Training both skills together eliminates wasted
            commutes and builds complete workplace confidence.
          </p>
        </div>

        {/* 4-Pillar Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Pillar 1 (Wide - 7 cols): Two Essential Career Pillars in One Place */}
          <div className="bento-reveal reveal-item lg:col-span-7 rounded-xl bg-[#0F2942] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 border border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="max-w-md">
                <p className="font-mono text-xs text-[#2DD4BF] tabular-nums">
                  01. Unified Curriculum
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white leading-snug">
                  Two Essential Career Pillars in One Place
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                  Communication clarity paired with practical computer confidence. Students draft
                  resumes in MS Word, prepare charts in Excel, and present their findings aloud
                  in English—bridging the gap between technical tasks and client communication.
                </p>
              </div>

              {/* Custom Geometric Dual-Track Diagram SVG */}
              <div className="shrink-0 self-center sm:self-start">
                <svg
                  viewBox="0 0 140 120"
                  fill="none"
                  className="w-36 h-32"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="10"
                    width="74"
                    height="56"
                    rx="8"
                    fill="#091B2D"
                    stroke="#2DD4BF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M20 26H66M20 36H56M20 46H44"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <rect
                    x="58"
                    y="52"
                    width="76"
                    height="58"
                    rx="8"
                    fill="#163A5C"
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M72 72H120M72 84H120M96 64V98"
                    stroke="#2DD4BF"
                    strokeOpacity="0.6"
                    strokeWidth="1.3"
                  />
                  <rect x="74" y="88" width="18" height="7" rx="2" fill="#0D9488" />
                </svg>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300 font-mono">
              <span>Spoken Fluency + Workplace Emails</span>
              <span aria-hidden="true">·</span>
              <span>MS Office + Spreadsheet Accuracy</span>
            </div>
          </div>

          {/* Pillar 2 (5 cols): Practice-First Classroom & Lab Sessions */}
          <div className="bento-reveal reveal-item lg:col-span-5 rounded-xl bg-[#F9FAFB] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#0D9488] tabular-nums">
                02. Active Methodology
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#0F2942] leading-snug">
                Practice-First Classroom &amp; Lab Sessions
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Instead of passive chalkboard lectures, every batch combines live guided speaking
                exercises with individual hands-on computer workstations. You learn by speaking
                daily and building real documents yourself.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-600 tabular-nums">
              <span>Speaking Drills: Daily</span>
              <span className="text-[#0D9488] font-semibold">1 Student : 1 PC</span>
            </div>
          </div>

          {/* Pillar 3 (5 cols): Supportive, Judgment-Free Coaching */}
          <div className="bento-reveal reveal-item lg:col-span-5 rounded-xl bg-[#F9FAFB] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#D97706] tabular-nums">
                03. Personal Attention
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#0F2942] leading-snug">
                Supportive, Judgment-Free Coaching
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Built specifically for learners starting from Hindi-medium or foundational basics as
                well as graduates refining professional polish. Mistakes are corrected gently and
                constructively in small, encouraging cohorts.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-medium text-[#0F2942]">
              Beginner-friendly pace with clear Hindi-to-English concept bridging when needed
            </div>
          </div>

          {/* Pillar 4 (Wide - 7 cols): Flexible Batch Timings in Delhi */}
          <div className="bento-reveal reveal-item lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7">
                <p className="font-mono text-xs text-[#0D9488] tabular-nums">
                  04. Delhi Convenience
                </p>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#0F2942] leading-snug">
                  Flexible Batch Timings in Delhi
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Morning, afternoon, and evening batches Monday through Saturday fit easily around
                  college lectures, competitive exam study, or part-time office shifts.
                </p>
              </div>
              <div className="sm:col-span-5 rounded-lg bg-[#F9FAFB] border border-slate-200 p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                  <span className="font-semibold text-[#0F2942]">Morning Shift</span>
                  <span className="font-mono text-slate-600 tabular-nums">8:30 AM – 12:00 PM</span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                  <span className="font-semibold text-[#0F2942]">Afternoon Shift</span>
                  <span className="font-mono text-slate-600 tabular-nums">12:30 PM – 4:00 PM</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#0F2942]">Evening Shift</span>
                  <span className="font-mono text-slate-600 tabular-nums">4:30 PM – 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Path Progression Strip */}
        <div id="learning-path" className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0D9488] tracking-wide">
                Step-by-Step Progression
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                Your 3-Stage Learning Path to Job Readiness
              </h3>
            </div>
            <a
              href="#demo-booking"
              className="text-sm font-semibold text-[#0D9488] hover:text-[#0F766E] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Start with Stage 01 Free Demo
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEARNING_PATH_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="bento-reveal reveal-item rounded-xl bg-[#F9FAFB] border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-lg font-bold text-[#0D9488] tabular-nums">
                      {stage.step}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{stage.meta}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-[#0F2942]">{stage.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
