'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import FloatingBeans from './FloatingBeans';
import AnimatedCounter from './AnimatedCounter';
import { heroStats } from '@/lib/data';
import { useMousePosition } from '@/hooks/useMousePosition';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();
  const [cardOffset, setCardOffset] = useState({ x: 0, y: 0 });

  // Scroll Parallax for Background Image and Stats
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacityCard = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Handle tiny mouse parallax on card
  useEffect(() => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    // Calculate delta from center (ranges roughly from -0.5 to 0.5)
    const dx = (mouse.x - centerX) / (width / 2);
    const dy = (mouse.y - centerY) / (height / 2);
    // Amplify slightly
    setCardOffset({ x: dx * 12, y: dy * 12 });
  }, [mouse]);

  const headingLines = [
    { text: 'Fresh Coffee.', italic: false },
    { text: 'Delicious Food.', italic: false },
    { text: 'Beautiful Moments.', italic: true },
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-dark select-none"
      id="hero"
    >
      {/* Background Image with Parallax & Slow Zoom */}
      <motion.div
        className="absolute inset-0 z-0 scale-105"
        style={{ y: yBg }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80&fit=crop"
          alt="Luxury Cafe Interior"
          fill
          priority
          className="object-cover object-center opacity-45 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/30 via-dark/60 to-dark" />
      </motion.div>

      {/* Floating particles */}
      <FloatingBeans count={6} />

      {/* Center Glassmorphism Card */}
      <div className="flex-grow flex items-center justify-center px-6 relative z-20">
        <motion.div
          style={{
            opacity: opacityCard,
            x: cardOffset.x,
            y: cardOffset.y,
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-3xl p-8 md:p-14 max-w-3xl w-full text-center shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle shine highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

          {/* Heading revealed line by line */}
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary tracking-tight leading-tight">
            {headingLines.map((line, idx) => (
              <motion.span
                key={idx}
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {line.italic ? (
                  <span className="font-heading italic text-secondary font-medium block md:inline">
                    {line.text}
                  </span>
                ) : (
                  line.text + ' '
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-6 text-sm md:text-base font-body text-text/80 leading-relaxed max-w-xl mx-auto"
          >
            Experience handcrafted coffee, mouthwatering meals, and a cozy atmosphere designed for slow living and artisanal excellence.
          </motion.p>

          {/* Buttons popping in */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => handleScrollTo('booking')}
              className="w-full sm:w-auto font-label text-xs uppercase tracking-widest bg-primary hover:bg-secondary text-cream py-4 px-8 rounded-full font-semibold transition-all duration-300 shadow-lg cursor-pointer transform hover:scale-105 active:scale-95"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => handleScrollTo('menu')}
              className="w-full sm:w-auto font-label text-xs uppercase tracking-widest bg-cream/50 hover:bg-cream border border-border text-primary py-4 px-8 rounded-full font-semibold transition-all duration-300 cursor-pointer transform hover:scale-105 active:scale-95"
            >
              Explore Menu
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Stats Counter Section */}
      <div className="w-full border-t border-border/10 bg-dark/20 backdrop-blur-sm py-6 relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-3 gap-4 items-center justify-items-center text-center">
          {heroStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + idx * 0.15, duration: 0.8 }}
              className="flex flex-col md:flex-row items-center md:gap-3"
            >
              <div className="font-heading text-xl md:text-3xl font-bold text-cream">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[10px] md:text-xs font-label uppercase tracking-widest text-accent font-medium mt-1 md:mt-0">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
