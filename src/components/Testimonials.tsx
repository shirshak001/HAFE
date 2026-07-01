'use client';

import { testimonials } from '@/lib/data';
import { Star } from 'lucide-react';

export default function Testimonials() {
  // Duplicate testimonials list to ensure seamless infinite looping marquee
  const marqueeList = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-background overflow-hidden relative" id="testimonials">
      {/* Decorative vertical mask shades on sides for smooth fading marquee */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
          Shared Moments
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
          Guest Testimonials
        </h2>
      </div>

      {/* Infinite Scrolling Marquee Wrapper */}
      <div className="w-full flex overflow-hidden py-4 select-none relative">
        <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] shrink-0">
          {marqueeList.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="glass w-[320px] md:w-[380px] rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-lg border border-border/40 transition-shadow duration-300 shrink-0"
            >
              {/* Review Text */}
              <p className="text-text/80 text-xs md:text-sm font-body leading-relaxed mb-6 italic">
                "{item.review}"
              </p>

              {/* Author & Rating detail */}
              <div className="flex justify-between items-center border-t border-border/40 pt-4 mt-auto">
                <div className="flex items-center gap-3">
                  {/* Round Avatar initials */}
                  <div className="w-10 h-10 rounded-full bg-primary/5 border border-border flex items-center justify-center font-heading text-xs font-bold text-primary uppercase shrink-0">
                    {item.avatar}
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-primary">
                      {item.name}
                    </h3>
                    <p className="text-[10px] font-label uppercase tracking-widest text-text/50">
                      {item.role}
                    </p>
                  </div>
                </div>

                {/* Star Ratings */}
                <div className="flex gap-0.5">
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      size={12}
                      className="fill-accent text-accent"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
