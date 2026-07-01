'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Clock, CheckCircle } from 'lucide-react';
import { BookingFormData } from '@/types';

// Client side only resolver since we want pure frontend validation
const bookingSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number' }),
  date: z.string().nonempty({ message: 'Please select a date' }),
  time: z.string().nonempty({ message: 'Please select a time' }),
  guests: z.coerce.number().min(1).max(20),
  specialRequest: z.string().optional(),
});

export default function Booking() {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema) as any,
    defaultValues: {
      guests: 2,
      time: '09:00 AM',
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    // Pure frontend simulation of table booking
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSuccess(true);
    reset();
  };

  const guestOptions = [1, 2, 3, 4, 5, 6, 8, 10];
  const timeOptions = [
    '07:00 AM',
    '08:00 AM',
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '05:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM',
    '09:00 PM',
  ];

  return (
    <section className="section-padding bg-background relative overflow-hidden" id="booking">
      {/* Background soft glow elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10 px-4">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="booking-form"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-cream border border-border/80 rounded-[2.5rem] p-8 md:p-14 shadow-xl"
            >
              {/* Header */}
              <div className="text-center mb-10">
                <span className="text-[10px] font-label uppercase tracking-widest text-accent font-semibold block mb-2">
                  Reservations
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                  Book Your Table
                </h2>
                <p className="text-text/70 text-xs font-body mt-2">
                  Reserve your space in our sanctuary of slow living.
                </p>
              </div>

              {/* Form Grid */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name input */}
                  <div>
                    <label htmlFor="name" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        placeholder="John Doe"
                        {...register('name')}
                        className={`w-full bg-transparent border-b ${
                          errors.name ? 'border-error' : 'border-border/80'
                        } focus:border-primary py-3 text-sm text-text font-body placeholder:text-text/30 outline-none transition-colors duration-300`}
                      />
                    </div>
                    {errors.name && (
                      <p className="text-[10px] text-error font-body mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Guest selector */}
                  <div>
                    <label htmlFor="guests" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                      Number of Guests
                    </label>
                    <div className="relative">
                      <select
                        id="guests"
                        {...register('guests')}
                        className="w-full bg-transparent border-b border-border/80 focus:border-primary py-3 text-sm text-text font-body outline-none appearance-none cursor-pointer transition-colors duration-300"
                      >
                        {guestOptions.map((num) => (
                          <option key={num} value={num} className="bg-cream">
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      <User size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-text/40 pointer-events-none" />
                    </div>
                  </div>

                  {/* Date picker */}
                  <div>
                    <label htmlFor="date" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                      Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="date"
                        {...register('date')}
                        className={`w-full bg-transparent border-b ${
                          errors.date ? 'border-error' : 'border-border/80'
                        } focus:border-primary py-3 text-sm text-text font-body outline-none cursor-pointer transition-colors duration-300`}
                      />
                    </div>
                    {errors.date && (
                      <p className="text-[10px] text-error font-body mt-1">{errors.date.message}</p>
                    )}
                  </div>

                  {/* Preferred Time selector */}
                  <div>
                    <label htmlFor="time" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                      Preferred Time
                    </label>
                    <div className="relative">
                      <select
                        id="time"
                        {...register('time')}
                        className="w-full bg-transparent border-b border-border/80 focus:border-primary py-3 text-sm text-text font-body outline-none appearance-none cursor-pointer transition-colors duration-300"
                      >
                        {timeOptions.map((t) => (
                          <option key={t} value={t} className="bg-cream">
                            {t}
                          </option>
                        ))}
                      </select>
                      <Clock size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-text/40 pointer-events-none" />
                    </div>
                  </div>

                  {/* Email input */}
                  <div>
                    <label htmlFor="email" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="john@example.com"
                      {...register('email')}
                      className={`w-full bg-transparent border-b ${
                        errors.email ? 'border-error' : 'border-border/80'
                      } focus:border-primary py-3 text-sm text-text font-body placeholder:text-text/30 outline-none transition-colors duration-300`}
                    />
                    {errors.email && (
                      <p className="text-[10px] text-error font-body mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone input */}
                  <div>
                    <label htmlFor="phone" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="(123) 456-7890"
                      {...register('phone')}
                      className={`w-full bg-transparent border-b ${
                        errors.phone ? 'border-error' : 'border-border/80'
                      } focus:border-primary py-3 text-sm text-text font-body placeholder:text-text/30 outline-none transition-colors duration-300`}
                    />
                    {errors.phone && (
                      <p className="text-[10px] text-error font-body mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Special Request Details */}
                <div>
                  <label htmlFor="specialRequest" className="block text-[10px] font-label uppercase tracking-widest text-text/60 font-semibold mb-2">
                    Special Requests
                  </label>
                  <textarea
                    id="specialRequest"
                    rows={2}
                    placeholder="Tell us about allergies or special occasions..."
                    {...register('specialRequest')}
                    className="w-full bg-transparent border-b border-border/80 focus:border-primary py-3 text-sm text-text font-body placeholder:text-text/30 outline-none resize-none transition-colors duration-300"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-4 flex justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto font-label text-xs uppercase tracking-widest bg-primary hover:bg-secondary text-cream py-4 px-12 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-cream border border-border/85 rounded-[2.5rem] p-12 md:p-20 text-center shadow-xl flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
                className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-6 text-primary"
              >
                <CheckCircle size={44} strokeWidth={1.5} />
              </motion.div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-3">
                Table Reserved Successfully
              </h2>
              <p className="text-text/80 text-sm font-body max-w-md mb-8 leading-relaxed">
                We've reserved your table and sent a confirmation message to your email address. We look forward to hosting you.
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className="font-label text-xs uppercase tracking-widest border border-primary text-primary hover:bg-primary hover:text-cream py-3.5 px-8 rounded-full font-semibold transition-all duration-300 cursor-pointer"
              >
                Book Another Table
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
