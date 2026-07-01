'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { timelineItems } from '@/lib/data';
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants';

export default function Story() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll for the story image container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={containerRef} className="section-padding bg-background relative overflow-hidden" id="story">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Image with floating badge & Parallax */}
        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
            <motion.div
              style={{ y: yImage, height: '120%', top: '-10%' }}
              className="absolute inset-0 w-full"
            >
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&q=80&fit=crop"
                alt="Artisanal Brewing Process"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </motion.div>
          </div>

          {/* Floating glass badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-6 -right-6 md:right-10 md:-bottom-10 glass rounded-3xl p-6 md:p-8 shadow-xl max-w-[200px] text-center border border-border"
          >
            <span className="font-heading text-2xl font-bold text-primary block">
              Since 2014
            </span>
            <span className="text-[10px] font-label uppercase tracking-widest text-text/60 mt-1 block">
              "We don't just brew coffee; we craft moments that last a lifetime."
            </span>
          </motion.div>
        </div>

        {/* Right Column: Narrative and Timeline */}
        <div className="lg:col-span-6 mt-8 lg:mt-0">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="flex flex-col gap-6"
          >
            <motion.div variants={staggerItem}>
              <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
                Our Story
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-tight">
                Farm-to-Table Philosophy
              </h2>
            </motion.div>

            <motion.p variants={staggerItem} className="text-text/80 text-sm md:text-base font-body leading-relaxed">
              At Hungry Keya, our journey begins in the high-altitude plantations of East Africa and Central America. We partner directly with small-scale farmers who share our commitment to regenerative agriculture and exceptional quality. Every bean is roasted in small batches in our local atelier to preserve its unique terroir.
            </motion.p>

            {/* Core Values Timeline list */}
            <motion.div variants={staggerContainer} className="space-y-6 mt-4">
              {timelineItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={staggerItem}
                  className="flex gap-4 items-start group"
                >
                  <div className="flex flex-col items-center">
                    <div className="font-heading text-sm font-bold text-cream bg-secondary w-12 h-12 rounded-full flex items-center justify-center border border-border/10 shadow-sm shrink-0">
                      {item.year}
                    </div>
                    {idx !== timelineItems.length - 1 && (
                      <div className="w-[1px] h-10 bg-border/40 my-2" />
                    )}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-heading text-base font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-text/70 text-xs font-body leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
