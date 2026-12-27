import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { LeadershipAndContact } from './components/LeadershipAndContact';
import { CursorAura, ScrollProgressBar } from './components/MotionPrimitives';

export function App() {
  const [isIvory, setIsIvory] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('ivory', isIvory);
  }, [isIvory]);

  const handleInquireVenture = (ventureName: string) => {
    setInquirySubject(ventureName);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <ScrollProgressBar />
      <CursorAura />
      <Navbar isIvory={isIvory} onToggleTheme={() => setIsIvory((prev) => !prev)} />
      <main className="flex-1">
        <Hero isIvory={isIvory} />
        <PortfolioSection onInquireVenture={handleInquireVenture} />
        <LeadershipAndContact inquirySubject={inquirySubject} />
      </main>
    </div>
  );
}

export default App;
