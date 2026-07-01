'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { cardHover, staggerContainer, staggerItem } from '@/animations/variants';

interface SpecialItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

const specials: SpecialItem[] = [
  {
    id: 's1',
    name: 'Hungry Special Mixed Sizzler',
    description: 'Our premium signature hot sizzling platter with seasoned rice, chicken steak, french fries, and grilled vegetables in savory sauce.',
    price: 159.0,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80&fit=crop',
  },
  {
    id: 's2',
    name: 'Pan-Fried Gravy Momos',
    description: 'Crispy pan-fried chicken momos tossed in a delicious spicy garlic gravy, a student-favorite dish.',
    price: 79.0,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80&fit=crop',
  },
  {
    id: 's3',
    name: 'Chicken Kosha & Indian Pulao Combo',
    description: 'Fragrant sweet basmati rice pulao served with two pieces of rich, slow-cooked spicy chicken kosha.',
    price: 129.0,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80&fit=crop',
  },
];

export default function Specials() {
  return (
    <section className="section-padding bg-cream/30" id="specials">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
            Chef's Selection
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            Featured Specials
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {specials.map((item) => (
            <motion.div
              key={item.id}
              variants={staggerItem}
              className="bg-white rounded-3xl overflow-hidden border border-border/40 shadow-sm hover:shadow-xl transition-shadow group flex flex-col h-full"
            >
              {/* Image box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-dark/5 group-hover:bg-dark/10 transition-colors duration-300" />
              </div>

              {/* Description box */}
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-text/70 text-xs font-body leading-relaxed mt-2 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-border/30 pt-4 mt-6 flex items-center justify-between">
                  <span className="font-heading text-base font-bold text-secondary">
                    Order for ₹{item.price.toFixed(0)}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cream group-hover:border-primary transition-all duration-300">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
