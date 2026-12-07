'use client';
import { useState } from 'react';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Showcase from '@/components/Showcase';
import BreakSection from '@/components/BreakSection';
import Collection from '@/components/Collection';
import Story from '@/components/Story';
import Footer from '@/components/Footer';
import Drip from '@/components/Drip';

export default function Home() {
  const [active, setActive] = useState(0);
  const pick = (i) => {
    setActive(i);
    document.getElementById('variants')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <main>
      <Loader />
      <Navbar />
      <Hero />
      <Marquee />
      <Showcase active={active} setActive={setActive} />
      <BreakSection />
      <Drip color="#2b1209" className="drip-collection" />
      <Collection onPick={pick} />
      <Story />
      <Footer />
    </main>
  );
}
