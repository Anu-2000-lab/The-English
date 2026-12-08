import { useState, useEffect } from 'react';
import { ArrowRight, Phone, Check, BookOpen, Monitor, Layers } from 'lucide-react';
import {
  HERO_READINESS_OUTCOMES,
  TRACK_PREVIEWS,
  INSTITUTE_PHONE,
  INSTITUTE_PHONE_HREF,
} from '../data/instituteData';

interface HeroSectionProps {
  onSelectTrackCourse: (courseTitle: string) => void;
}

export function HeroSection({ onSelectTrackCourse }: HeroSectionProps) {
  const [activeOutcomeIndex, setActiveOutcomeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activePreviewId, setActivePreviewId] = useState<'english' | 'computer' | 'combo'>('combo');

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveOutcomeIndex((prev) => (prev + 1) % HERO_READINESS_OUTCOMES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentOutcome = HERO_READINESS_OUTCOMES[activeOutcomeIndex];
  const currentPreview =
    TRACK_PREVIEWS.find((t) => t.id === activePreviewId) ?? TRACK_PREVIEWS[2];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F2942] text-white border-b border-slate-800"
    >
      {/* Subtle architectural geometric grid */}
      <div className="hero-grid-pattern absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Soft radial gradient & geometric accent shapes */}
      <div
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#0D9488]/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute top-14 right-12 w-24 h-24 pointer-events-none opacity-25 animate-float-slow"
        aria-hidden="true"
      >
        <svg viewBox="0 0 96 96" fill="none" className="w-full h-full">
          <rect x="8" y="8" width="80" height="80" rx="12" stroke="#2DD4BF" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M26 36H70M26 48H58M26 60H46" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <div
        className="hidden lg:block absolute bottom-12 left-10 w-20 h-20 pointer-events-none opacity-20 animate-float-delayed"
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
          <circle cx="40" cy="40" r="32" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M25 40H55M40 25V55" stroke="#2DD4BF" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Headline, Proposition & Dual-Track Readiness Switcher */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Unboxed credibility kicker */}
              <p className="text-xs sm:text-sm font-medium text-[#2DD4BF] tracking-wide mb-4">
                Delhi Campus
                <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                English Communication &amp; Computer Training
              </p>

              <h1
                className="font-display font-bold text-white leading-[1.12] tracking-tight max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Master Confident English and Practical Computer Skills Under One Roof
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-slate-200/95 leading-relaxed max-w-2xl">
                Pairing fluent spoken and written communication with hands-on computer proficiency
                prepares students, college graduates, and job seekers across Delhi for modern
                offices, interviews, and higher studies.
              </p>

              {/* Live Interactive Dual-Track Readiness Switcher */}
              <div
                className="mt-8 rounded-xl bg-[#091B2D]/85 border border-white/15 p-4 sm:p-5 max-w-2xl"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <span className="text-xs font-medium text-slate-300 tracking-wide">
                    Dual-Track Readiness Focus
                  </span>
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Readiness outcomes">
                    {HERO_READINESS_OUTCOMES.map((item, idx) => {
                      const active = idx === activeOutcomeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            setActiveOutcomeIndex(idx);
                            setIsPaused(true);
                          }}
                          className={`px-2.5 py-1 rounded text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                            active
                              ? 'bg-[#0D9488] text-white font-semibold'
                              : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {item.step}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3.5 min-h-[82px] flex flex-col justify-center">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[#F59E0B] tracking-wider">
                      {currentOutcome.tag}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      Outcome {currentOutcome.step} / 03
                    </span>
                  </div>
                  <p className="mt-1.5 text-base sm:text-[17px] font-semibold text-white leading-snug">
                    {currentOutcome.headline}
                  </p>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    {currentOutcome.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={INSTITUTE_PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                <span className="font-mono tabular-nums">Call {INSTITUTE_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Skill Track Preview Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl bg-white text-[#0F2942] border border-slate-200 shadow-xl flex flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Interactive Curriculum</p>
                    <h2 className="text-lg font-bold text-[#0F2942]">Skill Track Preview</h2>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#0D9488] tabular-nums">
                    {currentPreview.code}
                  </span>
                </div>

                {/* Track Switcher Tabs */}
                <div
                  className="mt-4 grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg"
                  role="tablist"
                  aria-label="Skill Track Preview Tabs"
                >
                  {TRACK_PREVIEWS.map((track) => {
                    const isActive = track.id === activePreviewId;
                    const Icon =
                      track.id === 'english'
                        ? BookOpen
                        : track.id === 'computer'
                          ? Monitor
                          : Layers;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePreviewId(track.id)}
                        className={`flex items-center justify-center gap-1.5 px-2 py-2 rounded-md text-xs font-semibold transition-all whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                          isActive
                            ? 'bg-white text-[#0F2942] shadow-sm'
                            : 'text-slate-600 hover:text-[#0F2942]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                        <span className="truncate">
                          {track.id === 'english'
                            ? 'English'
                            : track.id === 'computer'
                              ? 'Computer'
                              : 'Combo'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Track Details */}
                <div className="mt-5">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                    <span className="font-medium text-[#0F2942]">{currentPreview.format}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{currentPreview.duration}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0F2942]">
                    {currentPreview.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {currentPreview.modules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-[#0D9488] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Callout + Action */}
              <div className="mt-6 pt-4 border-t border-slate-200 space-y-4">
                <div className="rounded-lg bg-[#F9FAFB] border border-slate-200 p-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                    <span>{currentPreview.calloutLabel}</span>
                    <span className="text-[#D97706] font-semibold">PRACTICE FORMAT</span>
                  </div>
                  <p className="mt-1 font-mono text-xs font-medium text-[#0F2942]">
                    {currentPreview.calloutValue}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{currentPreview.practiceFocus}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTrackCourse(currentPreview.targetCourseTitle)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163A5C] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  <span>Book Demo for {currentPreview.tabLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
