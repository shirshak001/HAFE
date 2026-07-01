'use client';

import Loader from '@/components/Loader';
import ScrollProgress from '@/components/ScrollProgress';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Story from '@/components/Story';
import Specials from '@/components/Specials';
import Booking from '@/components/Booking';
import Gallery from '@/components/Gallery';
import Rewards from '@/components/Rewards';
import Testimonials from '@/components/Testimonials';
import LocationMap from '@/components/LocationMap';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      
      {/* Page layout wrapper */}
      <div className="relative min-h-screen flex flex-col justify-between">
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          <Menu />
          <Story />
          <Specials />
          <Booking />
          <Gallery />
          <Rewards />
          <Testimonials />
          <LocationMap />
        </main>
        
        <Footer />
      </div>
    </SmoothScroll>
  );
}
