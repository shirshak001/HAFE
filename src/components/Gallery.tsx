'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { galleryImages } from '@/lib/data';
import { staggerContainer, staggerItem } from '@/animations/variants';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => {
    setActiveImageIdx(idx);
  };

  const closeLightbox = () => {
    setActiveImageIdx(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIdx !== null) {
      setActiveImageIdx((activeImageIdx + 1) % galleryImages.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIdx !== null) {
      setActiveImageIdx((activeImageIdx - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section className="section-padding bg-cream" id="gallery">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
            Visual Journey
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            Gallery
          </h2>
        </div>

        {/* Masonry-Style Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {galleryImages.map((image, idx) => (
            <motion.div
              key={image.id}
              variants={staggerItem}
              className="break-inside-avoid relative overflow-hidden rounded-3xl cursor-pointer group shadow-sm hover:shadow-xl transition-shadow"
              onClick={() => openLightbox(idx)}
            >
              {/* Image Box */}
              <div className="relative overflow-hidden w-full bg-border/20" style={{ aspectRatio: `${image.width}/${image.height}` }}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-cream/90 flex items-center justify-center text-primary transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal overlay */}
        <AnimatePresence>
          {activeImageIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[10000] bg-dark/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out select-none"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-3 text-cream/80 hover:text-cream hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>

              {/* Prev Button */}
              <button
                onClick={prevImage}
                className="absolute left-4 md:left-8 p-3 text-cream/80 hover:text-cream hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={32} />
              </button>

              {/* Lightbox Image Frame */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="relative max-w-5xl max-h-[80vh] aspect-[4/3] w-full cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={galleryImages[activeImageIdx].src}
                  alt={galleryImages[activeImageIdx].alt}
                  fill
                  className="object-contain"
                  priority
                />
                
                {/* Caption text */}
                <div className="absolute -bottom-16 left-0 right-0 text-center">
                  <p className="text-cream/90 font-label text-sm uppercase tracking-widest">
                    {galleryImages[activeImageIdx].alt}
                  </p>
                  <p className="text-cream/50 font-label text-[10px] uppercase tracking-wider mt-1">
                    {activeImageIdx + 1} / {galleryImages.length}
                  </p>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={nextImage}
                className="absolute right-4 md:right-8 p-3 text-cream/80 hover:text-cream hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={32} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
