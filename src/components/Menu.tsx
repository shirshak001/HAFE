'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { menuItems } from '@/lib/data';
import { cardHover, staggerContainer } from '@/animations/variants';

export default function Menu() {
  const [filter, setFilter] = useState<'all' | 'snacks' | 'momos' | 'burgers' | 'sizzlers' | 'rice' | 'beverages'>('all');

  const categories: { label: string; value: typeof filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Snacks', value: 'snacks' },
    { label: 'Momos', value: 'momos' },
    { label: 'Burgers', value: 'burgers' },
    { label: 'Sizzlers', value: 'sizzlers' },
    { label: 'Rice & Combos', value: 'rice' },
    { label: 'Beverages', value: 'beverages' },
  ];

  const filteredItems = menuItems.filter(
    (item) => filter === 'all' || item.category === filter
  );

  return (
    <section className="section-padding bg-cream" id="menu">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
              Our Curations
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
              Interactive Menu
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`relative font-label text-xs uppercase tracking-widest py-3 px-6 rounded-full border transition-all duration-300 font-semibold cursor-pointer ${
                  filter === cat.value
                    ? 'bg-primary text-cream border-primary shadow-sm'
                    : 'bg-transparent text-text/80 border-border hover:bg-background/80 hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover="hover"
                className="bg-white rounded-3xl overflow-hidden border border-border/50 flex flex-col h-full shadow-sm hover:shadow-xl hover:-translate-y-2.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative group"
              >
                {/* Image Container with shine effect & hover scaling */}
                <div className="relative h-64 w-full overflow-hidden">
                  <motion.div
                    className="w-full h-full relative"
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.08 },
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </motion.div>
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-dark/10 group-hover:bg-dark/20 transition-colors duration-300" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                    {item.badges.map((badge) => (
                      <span
                        key={badge}
                        className="bg-cream/90 backdrop-blur-sm text-primary text-[9px] uppercase tracking-widest font-label font-bold px-2.5 py-1 rounded-full shadow-sm border border-border/40"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-heading text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="font-heading text-base font-bold text-secondary ml-2 shrink-0">
                        ₹{item.price.toFixed(0)}
                      </span>
                    </div>
                    <p className="text-text/70 text-xs font-body leading-relaxed mb-4 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer details */}
                  <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-auto">
                    <span className="text-[10px] font-label text-text/50 uppercase tracking-widest flex items-center gap-1.5">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-accent"
                      >
                        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                      </svg>
                      {item.calories} kcal
                    </span>
                    <button className="text-[10px] font-label text-cream uppercase tracking-widest font-bold bg-primary hover:bg-secondary px-3 py-1.5 rounded-full transition-all duration-300 opacity-100 translate-y-0 md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm cursor-pointer">
                      Order Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
