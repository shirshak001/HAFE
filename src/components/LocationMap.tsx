'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { staggerContainer, staggerItem } from '@/animations/variants';

export default function LocationMap() {
  const address = "109, E Station Rd, Bhattacharya Pada, Chandra Pally, New Barrackpore, Kolkata, West Bengal 700131";
  const phone = "+91 9434685333";
  const hours = "4:00 PM - 11:00 PM";
  
  // Directions link pointing to the Hungry Keya entity on Google Maps
  const directionsUrl = "https://www.google.com/maps/dir//Hungry+Keya/data=!4m8!4m7!1m0!1m5!1m1!1s0x39f89f7b0f69a531:0x89300abfc627153b!2m2!1d88.4419957!2d22.6791404";
  const mapEmbedUrl = "https://maps.google.com/maps?q=Hungry%20Keya,%20New%20Barrackpore,%20Kolkata&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <section className="section-padding bg-background relative overflow-hidden" id="location">
      {/* Glow elements */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-xs font-label uppercase tracking-widest text-accent font-semibold block mb-2">
            Visit Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            Our Location
          </h2>
          <p className="text-text/70 text-xs font-body mt-2 max-w-md mx-auto">
            Drop by for a cozy hangout, delicious snacks, and signature momos.
          </p>
        </div>

        {/* Content Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Info Card - 5 columns */}
          <motion.div
            variants={staggerItem}
            className="lg:col-span-5 bg-cream border border-border/80 rounded-[2.5rem] p-8 md:p-12 shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                  Hungry Keya
                </h3>
                <p className="text-text/60 text-xs font-body leading-relaxed">
                  Your favorite student-friendly hangout spot in New Barrackpore.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address Info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-border/40">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block font-label text-[10px] uppercase tracking-widest text-text/50 font-semibold mb-1">
                      Address
                    </span>
                    <p className="text-text/80 text-xs font-body leading-relaxed">
                      {address}
                    </p>
                  </div>
                </div>

                {/* Phone Info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-border/40">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block font-label text-[10px] uppercase tracking-widest text-text/50 font-semibold mb-1">
                      Call Us
                    </span>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-text/80 hover:text-secondary text-xs font-body font-semibold transition-colors duration-300"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                {/* Hours Info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-border/40">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="block font-label text-[10px] uppercase tracking-widest text-text/50 font-semibold mb-1">
                      Atelier Hours
                    </span>
                    <p className="text-text/80 text-xs font-body font-medium">
                      Daily: {hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <div className="pt-8 border-t border-border/40 mt-8">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 font-label text-xs uppercase tracking-widest bg-primary hover:bg-secondary text-cream py-4 rounded-full font-bold transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                <Navigation size={14} className="animate-pulse" />
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Map Embed - 7 columns */}
          <motion.div
            variants={staggerItem}
            className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] relative rounded-[2.5rem] overflow-hidden border border-border/50 shadow-xl"
          >
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[110%] hover:grayscale-0 transition-all duration-700 ease-in-out"
              title="Google Maps Location of Hungry Keya"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
