'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('menu');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link checking based on scroll position
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      setIsMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      clipPath: 'circle(30px at calc(100% - 40px) 40px)',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
    opened: {
      opacity: 1,
      clipPath: 'circle(1200px at calc(100% - 40px) 40px)',
      transition: {
        type: 'spring',
        stiffness: 80,
        restDelta: 2,
      },
    },
  };

  const linkContainerVariants = {
    closed: { opacity: 0 },
    opened: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const linkItemVariants = {
    closed: { opacity: 0, y: 30 },
    opened: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-cream/90 backdrop-blur-md shadow-sm border-b border-border/40 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo on Left */}
          <a
            href="#"
            className="flex items-center gap-2 group cursor-pointer"
            onClick={(e) => handleLinkClick(e, '#')}
            aria-label="Hungry Keya Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary transition-transform duration-500 group-hover:rotate-12"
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
            <span className="font-heading text-lg font-bold tracking-widest text-primary uppercase">
              Hungry Keya
            </span>
          </a>

          {/* Navigation in Center */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative font-label text-xs uppercase tracking-widest transition-colors duration-300 py-1 ${
                    isActive ? 'text-primary font-medium' : 'text-text/75 hover:text-primary'
                  }`}
                >
                  {link.label}
                  {/* Current page indicator line */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  {/* Hover line reveal */}
                  {!isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent scale-x-0 origin-right transition-transform duration-300 hover:scale-x-100 hover:origin-left" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Book Table CTA on Right */}
          <div className="hidden md:flex items-center">
            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              className="relative overflow-hidden font-label text-xs uppercase tracking-widest bg-primary hover:bg-secondary text-cream py-3 px-6 rounded-full transition-colors duration-300 font-semibold shadow-sm hover:shadow-md"
            >
              Book a Table
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary focus:outline-none z-50"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Fullscreen mobile overlay menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="closed"
            animate="opened"
            exit="closed"
            variants={menuVariants as any}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-cream/98 backdrop-blur-lg"
          >
            <motion.div
              variants={linkContainerVariants as any}
              className="flex flex-col items-center gap-8 text-center"
            >
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <motion.div key={link.href} variants={linkItemVariants as any}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`font-heading text-3xl tracking-wide transition-colors duration-300 relative py-2 block ${
                        isActive ? 'text-primary font-bold' : 'text-text/70 hover:text-primary'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeMobileLine"
                          className="absolute -bottom-1 left-4 right-4 h-[2px] bg-secondary"
                        />
                      )}
                    </a>
                  </motion.div>
                );
              })}
              <motion.div variants={linkItemVariants as any} className="mt-4">
                <a
                  href="#booking"
                  onClick={(e) => handleLinkClick(e, '#booking')}
                  className="font-label text-sm uppercase tracking-widest bg-primary text-cream py-4 px-8 rounded-full font-semibold inline-block shadow-lg"
                >
                  Book a Table
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
