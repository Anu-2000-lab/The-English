import { useState, useEffect, type FormEvent } from 'react';
import { Phone, MapPin, Clock, CheckCircle2, AlertCircle, CalendarCheck } from 'lucide-react';
import { COURSES, INSTITUTE_PHONE, INSTITUTE_PHONE_HREF } from '../data/instituteData';

interface BookingSectionProps {
  selectedCourse: string;
  onCourseChange: (course: string) => void;
  highlightSignal: number;
}

const BATCH_TIMINGS = [
  'Morning (8:30 AM – 12:00 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:30 PM – 8:00 PM)',
  'Flexible / Need Counseling',
];

export function BookingSection({
  selectedCourse,
  onCourseChange,
  highlightSignal,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [timing, setTiming] = useState(BATCH_TIMINGS[0]);
  const [goalNote, setGoalNote] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [pulseForm, setPulseForm] = useState(false);

  useEffect(() => {
    if (highlightSignal > 0) {
      setSubmittedRef(null);
      setPulseForm(true);
      const timer = window.setTimeout(() => setPulseForm(false), 1200);
      return () => window.clearTimeout(timer);
    }
  }, [highlightSignal]);

  const validate = () => {
    const nextErrors: { name?: string; phone?: string } = {};
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `ECZ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName('');
    setPhone('');
    setGoalNote('');
    setErrors({});
  };

  return (
    <section
      id="demo-booking"
      className="py-16 sm:py-20 bg-white border-b border-slate-200"
    >
      <div id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Delhi Campus & Direct Contact Card */}
          <div className="lg:col-span-5 rounded-xl bg-[#0F2942] text-white p-6 sm:p-8 flex flex-col justify-between border border-slate-800">
            <div>
              <p className="text-xs font-semibold text-[#2DD4BF] tracking-wide">
                Visit or Call Us in Delhi
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                The English &amp; Computer Zone
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                Attend a free 45-minute demo class and personal skill counseling session before
                choosing your batch. Speak directly with our Delhi academic counselors.
              </p>

              {/* Architectural Delhi Campus SVG Map / Schematic */}
              <div className="mt-6 rounded-lg bg-[#091B2D] border border-white/10 p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
                  <span>DELHI TRAINING CENTER</span>
                  <span className="text-[#F59E0B]">IN-PERSON + PC LAB</span>
                </div>
                <svg
                  viewBox="0 0 320 110"
                  fill="none"
                  className="w-full h-24"
                  aria-hidden="true"
                >
                  <path d="M0 30H320M0 78H320" stroke="#1E3A5F" strokeWidth="1" />
                  <path d="M70 0V110M185 0V110M270 0V110" stroke="#1E3A5F" strokeWidth="1" />
                  <path
                    d="M15 88L105 55H225L305 24"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="160" cy="55" r="14" fill="#0D9488" fillOpacity="0.22" />
                  <circle cx="160" cy="55" r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                  <rect x="172" y="34" width="128" height="22" rx="4" fill="#0F2942" stroke="#2DD4BF" strokeWidth="1" />
                  <text x="180" y="48" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
                    ECZ Delhi Campus
                  </text>
                </svg>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Campus Location</dt>
                    <dd className="text-slate-300">
                      Delhi · Easily accessible classroom &amp; computer lab center (Call for exact
                      landmark &amp; nearest metro exit)
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Batch Timings</dt>
                    <dd className="text-slate-300">
                      Mon–Sat: Morning, Afternoon &amp; Evening Batches
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Direct Counseling &amp; Demo Line</dt>
                    <dd className="mt-0.5">
                      <a
                        href={INSTITUTE_PHONE_HREF}
                        className="font-mono text-lg font-semibold text-[#2DD4BF] hover:text-white underline underline-offset-4 tabular-nums"
                      >
                        {INSTITUTE_PHONE}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 text-xs text-slate-300">
              <p className="font-semibold text-white mb-1.5">What Your Free Demo Includes:</p>
              <p className="leading-relaxed">
                15-min English comfort check · 15-min hands-on PC lab tour · Personalized course &amp;
                batch timing recommendation.
              </p>
            </div>
          </div>

          {/* Right: Interactive Book a Free Demo Class Form */}
          <div
            className={`lg:col-span-7 rounded-xl bg-[#F9FAFB] border p-6 sm:p-8 flex flex-col justify-center transition-all duration-300 ${
              pulseForm
                ? 'border-[#0D9488] ring-2 ring-[#0D9488]/25'
                : 'border-slate-200'
            }`}
          >
            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="py-6 sm:py-10 text-center max-w-lg mx-auto space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#0D9488]/15 text-[#0D9488] flex items-center justify-center mx-auto">
                  <CalendarCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="font-mono text-xs font-semibold text-[#0D9488] tabular-nums">
                  DEMO REQUEST CONFIRMED · REF {submittedRef}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                  Thank You, {fullName.trim()}!
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Your free demo class request for{' '}
                  <span className="font-semibold text-[#0F2942]">{selectedCourse}</span> ({timing})
                  is recorded. Our Delhi counselor will call you on{' '}
                  <span className="font-mono font-semibold text-[#0F2942] tabular-nums">
                    {phone}
                  </span>{' '}
                  to confirm your demo seat.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={INSTITUTE_PHONE_HREF}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums">Call {INSTITUTE_PHONE}</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Book Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="pb-5 border-b border-slate-200">
                  <p className="text-xs font-semibold text-[#0D9488] tracking-wide">
                    Free Trial &amp; Skill Counseling
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                    Book a Free Demo Class
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Fill in your details below to reserve an upcoming morning, afternoon, or evening
                    demo slot in Delhi.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-sm font-semibold text-[#0F2942] mb-1.5"
                      >
                        Full Name <span className="text-[#D97706]">*</span>
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g., Ankit Sharma"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#0F2942] border transition-colors focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0D9488] focus:ring-[#0D9488]/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="block text-sm font-semibold text-[#0F2942] mb-1.5"
                      >
                        Mobile Number <span className="text-[#D97706]">*</span>
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="10-digit mobile number"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-lg bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F2942] border transition-colors focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0D9488] focus:ring-[#0D9488]/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="demo-course"
                        className="block text-sm font-semibold text-[#0F2942] mb-1.5"
                      >
                        Course / Combo Interest
                      </label>
                      <select
                        id="demo-course"
                        value={selectedCourse}
                        onChange={(e) => onCourseChange(e.target.value)}
                        className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#0F2942] border border-slate-300 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      >
                        {COURSES.map((course) => (
                          <option key={course.id} value={course.title}>
                            {course.title} ({course.duration})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-timing"
                        className="block text-sm font-semibold text-[#0F2942] mb-1.5"
                      >
                        Preferred Batch Timing
                      </label>
                      <select
                        id="demo-timing"
                        value={timing}
                        onChange={(e) => setTiming(e.target.value)}
                        className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#0F2942] border border-slate-300 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      >
                        {BATCH_TIMINGS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-goal"
                      className="block text-sm font-semibold text-[#0F2942] mb-1.5"
                    >
                      Learning Goal (Optional)
                    </label>
                    <input
                      id="demo-goal"
                      type="text"
                      value={goalNote}
                      onChange={(e) => setGoalNote(e.target.value)}
                      placeholder="e.g., Preparing for office interviews, college presentations, or Excel basics"
                      className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#0F2942] border border-slate-300 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Book Free Demo Class</span>
                    </button>

                    <p className="text-xs text-slate-500">
                      Or call directly at{' '}
                      <a
                        href={INSTITUTE_PHONE_HREF}
                        className="font-mono font-semibold text-[#0F2942] hover:text-[#0D9488] underline underline-offset-2 tabular-nums"
                      >
                        {INSTITUTE_PHONE}
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
