import { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  COURSES,
  COURSE_FILTER_TABS,
  type CourseCategory,
  type CourseItem,
} from '../data/instituteData';

interface CourseCatalogProps {
  onEnquireCourse: (courseTitle: string) => void;
}

function CourseDiagramIcon({ type }: { type: CourseItem['visualType'] }) {
  switch (type) {
    case 'speaking':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="8" fill="#0F2942" />
          <path
            d="M12 15.5C12 13.84 13.34 12.5 15 12.5H25C26.66 12.5 28 13.84 28 15.5V22.5C28 24.16 26.66 25.5 25 25.5H18L13.5 28.5V25.5C12.67 25.5 12 24.83 12 24V15.5Z"
            stroke="#2DD4BF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.5 17.5H23.5M16.5 20.8H21" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'writing':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="8" fill="#0F2942" />
          <rect x="11" y="10" width="18" height="20" rx="2" stroke="#2DD4BF" strokeWidth="1.6" />
          <path d="M15 15.5H25M15 19.5H25M15 23.5H20.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24.5" cy="24.5" r="2" fill="#F59E0B" />
        </svg>
      );
    case 'office':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="8" fill="#0F2942" />
          <rect x="10" y="11" width="20" height="14" rx="2" stroke="#2DD4BF" strokeWidth="1.6" />
          <path d="M16 29H24M20 25V29" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M14 16H21M14 19.5H26" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="8" fill="#0F2942" />
          <rect x="10.5" y="11" width="19" height="18" rx="2" stroke="#2DD4BF" strokeWidth="1.6" />
          <path d="M10.5 17H29.5M10.5 23H29.5M17 11V29" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="19" y="19" width="8.5" height="2.2" rx="1" fill="#F59E0B" />
        </svg>
      );
    case 'combo':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="8" fill="#0D9488" />
          <rect x="10" y="12" width="13" height="16" rx="2" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="17" y="10" width="13" height="16" rx="2" fill="#0F2942" stroke="#F59E0B" strokeWidth="1.6" />
          <path d="M20.5 15.5H26.5M20.5 19H24.5" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'interview':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="8" fill="#0F2942" />
          <circle cx="20" cy="15.5" r="4" stroke="#2DD4BF" strokeWidth="1.6" />
          <path d="M12.5 28C13.5 24 16.5 22 20 22C23.5 22 26.5 24 27.5 28" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M26 12.5L29 15.5L26 18.5" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function CourseCatalog({ onEnquireCourse }: CourseCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredCourses =
    selectedCategory === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll('.course-reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card, index) => {
      (card as HTMLElement).style.transitionDelay = `${index * 60}ms`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [selectedCategory]);

  return (
    <section id="courses" className="py-16 sm:py-20 bg-[#F9FAFB] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0D9488] tracking-wide">
              Structured Skill Tracks
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F2942] tracking-tight">
              Courses Built for Real Workplaces &amp; Confident Speaking
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Choose an individual English or computer module, or enroll in our integrated combo
              program designed for students and job seekers in Delhi.
            </p>
          </div>

          <p className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
            Showing {filteredCourses.length} of {COURSES.length} Programs
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Course Category Filter"
        >
          {COURSE_FILTER_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                  isActive
                    ? 'bg-[#0F2942] text-white border-[#0F2942] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0F2942]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Course Cards Grid */}
        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCourses.map((course) => (
            <article
              key={`${selectedCategory}-${course.id}`}
              className="course-reveal reveal-item bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between hover:border-[#0D9488]/60 hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Header row with custom SVG icon + unboxed metadata */}
                <div className="flex items-start justify-between gap-4">
                  <CourseDiagramIcon type={course.visualType} />
                  <div className="text-right">
                    <span className="font-mono text-xs font-semibold text-[#0D9488] tabular-nums">
                      {course.code}
                    </span>
                    <div className="mt-0.5 text-xs text-slate-500">
                      <span>{course.categoryLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{course.duration}</span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#0F2942] leading-snug">
                  {course.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#D97706]">
                  Format: {course.format}
                </p>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {course.summary}
                </p>

                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  {course.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0D9488] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                <p className="font-mono text-[11px] text-slate-600 bg-[#F9FAFB] border border-slate-200/80 rounded-md px-3 py-2">
                  {course.practicalDrill}
                </p>
                <button
                  type="button"
                  onClick={() => onEnquireCourse(course.title)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F2942] bg-slate-100 hover:bg-[#0D9488] hover:text-white rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  <span>Enquire About This Course</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
