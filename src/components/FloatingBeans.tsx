'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface BeanParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  rotate: number;
}

export default function FloatingBeans({ count = 8 }) {
  const [particles, setParticles] = useState<BeanParticle[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x-axis
      y: Math.random() * 100, // percentage y-axis
      size: Math.random() * 16 + 10, // 10px to 26px
      duration: Math.random() * 20 + 20, // 20s to 40s
      delay: Math.random() * -20, // Negative delay so they start at different times
      rotate: Math.random() * 360,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((bean) => (
        <motion.div
          key={bean.id}
          className="absolute text-accent/15"
          style={{
            left: `${bean.x}%`,
            top: `${bean.y}%`,
            width: bean.size,
            height: bean.size,
          }}
          animate={{
            y: ['0vh', '-100vh'],
            x: ['0vw', `${Math.sin(bean.id) * 5}vw`],
            rotate: [bean.rotate, bean.rotate + 360],
          }}
          transition={{
            duration: bean.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: bean.delay,
          }}
        >
          {/* Simple Coffee Bean SVG Outline */}
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path d="M12 3C7.5 3 4 7.5 4 12C4 16.5 7.5 21 12 21C16.5 21 20 16.5 20 12C20 7.5 16.5 3 12 3ZM12 18.5C9 18.5 6.5 15.6 6.5 12C6.5 8.4 9 5.5 12 5.5C15 5.5 17.5 8.4 17.5 12C17.5 15.6 15 18.5 12 18.5Z" />
            <path
              d="M12 5.5C10.5 7.5 10 10 10.5 12.5C11 15 12.5 17 14 18.5C12.5 17 11.5 15 11 12.5C10.5 10 11.5 7.5 12 5.5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
