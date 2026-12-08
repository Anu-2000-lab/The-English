import { Phone, Calendar } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INSTITUTE_PHONE, INSTITUTE_PHONE_HREF } from '../data/instituteData';

export function FooterAndMobileBar() {
  return (
    <>
      <footer className="bg-[#091B2D] text-slate-300 pb-20 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <BrandLogo variant="light" size="md" />
              <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
                A dual-focus English communication and practical computer training institute in
                Delhi helping students, graduates, and job seekers build lasting career fluency.
              </p>
              <p className="mt-4 text-xs font-mono text-[#2DD4BF] tabular-nums">
                Delhi Campus · Mon–Sat · {INSTITUTE_PHONE}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a href="#courses" className="hover:text-white transition-colors">
                    Courses &amp; Tracks
                  </a>
                </li>
                <li>
                  <a href="#why-both" className="hover:text-white transition-colors">
                    Why Learn Both Here
                  </a>
                </li>
                <li>
                  <a href="#learning-path" className="hover:text-white transition-colors">
                    3-Stage Learning Path
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Student Reviews
                  </a>
                </li>
                <li>
                  <a href="#demo-booking" className="hover:text-white transition-colors">
                    Book Free Demo
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
                Featured Programs
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a href="#courses" className="hover:text-white transition-colors">
                    Spoken English &amp; Confidence Building
                  </a>
                </li>
                <li>
                  <a href="#courses" className="hover:text-white transition-colors">
                    Grammar, Writing &amp; Workplace English
                  </a>
                </li>
                <li>
                  <a href="#courses" className="hover:text-white transition-colors">
                    Computer Fundamentals &amp; MS Office Suite
                  </a>
                </li>
                <li>
                  <a href="#courses" className="hover:text-white transition-colors">
                    English + Computer Combo Track
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>&copy; 2026 The English and Computer Zone · Delhi. All rights reserved.</p>
            <p>
              Direct Admissions Helpline:{' '}
              <a
                href={INSTITUTE_PHONE_HREF}
                className="font-mono text-slate-200 hover:text-white tabular-nums"
              >
                {INSTITUTE_PHONE}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar (< 768px) — compact 56px height */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-lg"
        role="region"
        aria-label="Quick Contact Actions"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={INSTITUTE_PHONE_HREF}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums">Call {INSTITUTE_PHONE}</span>
          </a>
          <a
            href="#demo-booking"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Free Demo</span>
          </a>
        </div>
      </div>
    </>
  );
}
