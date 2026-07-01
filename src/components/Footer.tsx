'use client';

import { useState } from 'react';
import { navLinks } from '@/lib/data';
import { Mail, MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark text-cream border-t border-white/5 pt-20 pb-8 relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Section: Newsletter subscription & brand */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-cream"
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
              <span className="font-heading text-lg font-bold tracking-widest uppercase">
                Hungry Keya
              </span>
            </div>
            <p className="text-cream/60 text-xs font-body leading-relaxed max-w-sm mb-6">
              Handcrafting moments of slow living and coffee perfection. Subscribe to our newsletter to receive recipes, exclusive event updates, and news.
            </p>

            {/* Newsletter input form */}
            <form onSubmit={handleSubscribe} className="relative max-w-md w-full">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-32 text-xs font-body text-cream placeholder:text-cream/40 focus:outline-none focus:border-accent transition-colors duration-300"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-accent hover:bg-cream hover:text-primary text-cream font-label text-[10px] uppercase tracking-widest font-bold px-6 rounded-full transition-colors duration-300 cursor-pointer"
              >
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </div>

          {/* Quick links columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent mb-6">
                Navigation
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-cream/60 hover:text-cream text-xs font-label uppercase tracking-widest transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location & Contact Info */}
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent mb-6">
                Connect
              </h3>
              <ul className="space-y-3.5 text-xs font-body text-cream/60">
                <li className="flex gap-2.5 items-start">
                  <MapPin size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>123 Artisan Lane, Brooklyn, NY 11201</span>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Phone size={14} className="text-accent shrink-0" />
                  <span>(123) 456-7890</span>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Mail size={14} className="text-accent shrink-0" />
                  <span>hello@hungrykeya.com</span>
                </li>
              </ul>
            </div>

            {/* Opening Hours */}
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent mb-6">
                Atelier Hours
              </h3>
              <ul className="space-y-3.5 text-xs font-body text-cream/60">
                <li className="flex gap-2.5 items-start">
                  <Clock size={14} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-cream/80">Mon - Fri</span>
                    <span>7:00 AM - 10:00 PM</span>
                  </div>
                </li>
                <li className="flex gap-2.5 items-start">
                  <Clock size={14} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-cream/80">Sat - Sun</span>
                    <span>8:00 AM - 11:00 PM</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyrights & Social Media icons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 text-cream/45 text-[10px] font-label uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Hungry Keya. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream transition-colors duration-300"
              aria-label="Instagram Page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream transition-colors duration-300"
              aria-label="Facebook Page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream transition-colors duration-300"
              aria-label="Twitter Feed"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
