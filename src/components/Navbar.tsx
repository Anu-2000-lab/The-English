import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INSTITUTE_PHONE, INSTITUTE_PHONE_HREF } from '../data/instituteData';

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Why Both', href: '#why-both' },
  { label: 'Learning Path', href: '#learning-path' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* 1. Top Announcement Bar (scrolls naturally, keeps sticky height compact on mobile) */}
      <div className="bg-[#091B2D] text-slate-100 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-slate-200 leading-snug">
            <span className="font-semibold text-[#F59E0B]">2026 Batches Open in Delhi</span>
            <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
            <span>Combined English &amp; Computer Skill Programs</span>
            <span className="hidden sm:inline mx-2 text-slate-400" aria-hidden="true">·</span>
            <span className="hidden sm:inline">Free Demo &amp; Counseling</span>
          </p>
          <a
            href={INSTITUTE_PHONE_HREF}
            className="inline-flex items-center gap-1.5 font-mono font-medium text-[#2DD4BF] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] rounded"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">{INSTITUTE_PHONE}</span>
          </a>
        </div>
      </div>

      {/* 2. Sticky Glassmorphism Navbar (3-zone Top Bar Contract) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-sm'
            : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] rounded-md shrink-0"
            aria-label="The English and Computer Zone Home"
          >
            <BrandLogo variant="dark" size="sm" />
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#0F2942] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#0D9488] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#demo-booking"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
            >
              Book Free Demo
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0F2942] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 text-sm font-medium text-[#0F2942] hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <a
                href={INSTITUTE_PHONE_HREF}
                onClick={handleLinkClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                <span className="font-mono tabular-nums">Call {INSTITUTE_PHONE}</span>
              </a>
              <a
                href="#demo-booking"
                onClick={handleLinkClick}
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap"
              >
                Book Free Demo
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
