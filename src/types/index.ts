export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  category: 'coffee' | 'breakfast' | 'lunch' | 'dessert' | 'snacks' | 'momos' | 'burgers' | 'sizzlers' | 'rice' | 'beverages';
  image: string;
  badges: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  review: string;
  rating: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface RewardTier {
  name: string;
  color: string;
  gradient: string;
  icon: string;
  benefits: string[];
  pointsRequired: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequest?: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}
