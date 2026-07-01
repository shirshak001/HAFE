'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { rewardTiers } from '@/lib/data';
import { Check } from 'lucide-react';

export default function Rewards() {
  const [selectedTier, setSelectedTier] = useState(0);

  return (
    <section className="section-padding bg-cream/10" id="rewards">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
            Loyalty Program
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            Hungry Keya Rewards
          </h2>
        </div>

        {/* Outer Split Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Loyalty Info (match Screenshot 8 layout) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs font-label uppercase tracking-widest text-accent font-bold mb-4 block">
              Join the Circle
            </span>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6 leading-snug">
              Unlock a world of craft coffee and luxury benefits.
            </h3>
            <p className="text-text/80 text-sm md:text-base font-body leading-relaxed mb-8">
              Join our exclusive circle of coffee enthusiasts. Earn points for every artisanal cup, unlock private tasting events, and receive early access to our seasonal farm-to-table menus.
            </p>

            {/* Benefit highlights */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-border">
                  <Check size={12} strokeWidth={2.5} />
                </span>
                <span className="text-xs md:text-sm font-body text-text/85">
                  Free drink every 10 stars earned.
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-border">
                  <Check size={12} strokeWidth={2.5} />
                </span>
                <span className="text-xs md:text-sm font-body text-text/85">
                  Complimentary birthday pastry and beverage.
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-border">
                  <Check size={12} strokeWidth={2.5} />
                </span>
                <span className="text-xs md:text-sm font-body text-text/85">
                  Invitations to exclusive 'Origin Tasting' workshops.
                </span>
              </div>
            </div>

            <div>
              <button className="font-label text-xs uppercase tracking-widest bg-primary hover:bg-secondary text-cream py-4 px-10 rounded-full font-semibold transition-all duration-300 shadow-md cursor-pointer">
                Join the Rewards Circle
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Card Preview (match Screenshot 8 layout) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* Interactive Luxury Membership Card */}
            <TiltCard tierIndex={selectedTier} />

            {/* Tier Select Pills */}
            <div className="flex gap-3 mt-8 bg-cream border border-border/80 p-1.5 rounded-full shadow-sm">
              {rewardTiers.map((tier, idx) => (
                <button
                  key={tier.name}
                  onClick={() => setSelectedTier(idx)}
                  className={`font-label text-[10px] uppercase tracking-widest py-2.5 px-6 rounded-full transition-all duration-300 font-semibold cursor-pointer ${
                    selectedTier === idx
                      ? 'bg-primary text-cream shadow-sm'
                      : 'bg-transparent text-text/75 hover:text-primary'
                  }`}
                >
                  {tier.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tier Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {rewardTiers.map((tier, idx) => {
            const isSelected = selectedTier === idx;
            return (
              <div
                key={tier.name}
                onClick={() => setSelectedTier(idx)}
                className={`border rounded-3xl p-8 cursor-pointer transition-all duration-500 flex flex-col justify-between h-full bg-white ${
                  isSelected
                    ? 'border-accent shadow-xl scale-[1.02]'
                    : 'border-border/60 hover:border-border shadow-sm'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span
                      className="font-heading text-lg font-bold"
                      style={{ color: tier.color }}
                    >
                      {tier.name} Tier
                    </span>
                    <span className="text-2xl">{tier.icon}</span>
                  </div>
                  <span className="text-[10px] font-label uppercase tracking-widest text-text/50 block mb-6">
                    {idx === 0 ? 'Starting tier' : `Requires ${tier.pointsRequired} points`}
                  </span>
                  
                  <ul className="space-y-3">
                    {tier.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5 items-start text-xs font-body text-text/80">
                        <Check size={14} className="text-accent shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Helper: Card 3D Tilt Component ─── */
function TiltCard({ tierIndex }: { tierIndex: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tier = rewardTiers[tierIndex];

  // Motion Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smooth movement
  const springX = useSpring(x, { damping: 25, stiffness: 200 });
  const springY = useSpring(y, { damping: 25, stiffness: 200 });

  // Map values to tilt rotation degrees
  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    // Normalize coordinates to -0.5 to 0.5
    const normX = (e.clientX - left) / width - 0.5;
    const normY = (e.clientY - top) / height - 0.5;
    x.set(normX);
    y.set(normY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Select dynamic styling based on tier
  const cardGradient =
    tierIndex === 2
      ? 'linear-gradient(135deg, #1d1d1d 0%, #3a302b 50%, #1d1d1d 100%)' // Gold Black luxury gradient
      : tierIndex === 1
      ? 'linear-gradient(135deg, #e5dfda 0%, #c49a6c 50%, #e5dfda 100%)' // Silver blend
      : 'linear-gradient(135deg, #8B5E3C 0%, #5C3D2E 100%)'; // Bronze warm brand gradient

  const cardText = tierIndex === 1 ? 'text-primary' : 'text-cream';
  const cardBorder = tierIndex === 1 ? 'border-primary/10' : 'border-white/10';

  return (
    <div className="perspective-[1000px] w-full max-w-[400px]">
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          background: cardGradient,
        }}
        className={`relative aspect-[1.58/1] w-full rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-2xl border ${cardBorder} select-none transition-all duration-300 group`}
      >
        {/* Shimmer Overlay on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

        {/* Top bar info */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={cardText}
            >
              <path
                d="M12 3C7.5 3 4 7.5 4 12C4 16.5 7.5 21 12 21C16.5 21 20 16.5 20 12C20 7.5 16.5 3 12 3ZM12 18.5C9 18.5 6.5 15.6 6.5 12C6.5 8.4 9 5.5 12 5.5C15 5.5 17.5 8.4 17.5 12C17.5 15.6 15 18.5 12 18.5Z"
                fill="currentColor"
              />
              <path
                d="M12 5.5C10.5 7.5 10 10 10.5 12.5C11 15 12.5 17 14 18.5C12.5 17 11.5 15 11 12.5C10.5 10 11.5 7.5 12 5.5Z"
                fill="#C49A6C"
              />
            </svg>
            <span className={`font-heading text-xs font-semibold uppercase tracking-widest ${cardText}`}>
              Hungry Keya
            </span>
          </div>
          {tierIndex === 2 && (
            <span className="text-gold text-lg animate-glow rounded-full">👑</span>
          )}
        </div>

        {/* Card Number */}
        <div>
          <span className={`text-[10px] font-label uppercase tracking-widest opacity-60 block ${cardText}`}>
            Membership Number
          </span>
          <span className={`font-heading text-lg md:text-xl font-bold tracking-widest mt-1 block ${cardText}`}>
            0042 8192 1044 0229
          </span>
        </div>

        {/* Footer details */}
        <div className="flex justify-between items-end border-t border-white/10 pt-4 mt-2">
          <div>
            <span className={`text-[8px] font-label uppercase tracking-widest opacity-60 block ${cardText}`}>
              Member Since
            </span>
            <span className={`font-label text-xs uppercase tracking-wider font-semibold ${cardText}`}>
              2024
            </span>
          </div>
          <div className="text-right">
            <span className={`text-[8px] font-label uppercase tracking-widest opacity-60 block ${cardText}`}>
              Status
            </span>
            <span className={`font-label text-xs uppercase tracking-wider font-semibold ${cardText}`}>
              {tier.name}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
