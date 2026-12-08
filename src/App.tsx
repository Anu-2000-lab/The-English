import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatCounterStrip } from './components/StatCounterStrip';
import { CourseCatalog } from './components/CourseCatalog';
import { WhyLearnBoth } from './components/WhyLearnBoth';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { FooterAndMobileBar } from './components/FooterAndMobileBar';
import { COURSES } from './data/instituteData';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSES[4].title);
  const [highlightSignal, setHighlightSignal] = useState<number>(0);

  const handleSelectCourseAndScroll = useCallback((courseTitle: string) => {
    setSelectedCourse(courseTitle);
    setHighlightSignal((prev) => prev + 1);
    const target = document.getElementById('demo-booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] text-[#0F2942]">
      <Navbar />
      <main className="flex-1">
        <HeroSection onSelectTrackCourse={handleSelectCourseAndScroll} />
        <StatCounterStrip />
        <CourseCatalog onEnquireCourse={handleSelectCourseAndScroll} />
        <WhyLearnBoth />
        <ReviewsSection />
        <BookingSection
          selectedCourse={selectedCourse}
          onCourseChange={setSelectedCourse}
          highlightSignal={highlightSignal}
        />
      </main>
      <FooterAndMobileBar />
    </div>
  );
}
