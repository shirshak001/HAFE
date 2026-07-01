import type { MenuItem, Testimonial, GalleryImage, RewardTier, NavLink, TimelineItem, StatItem } from '@/types';

export const navLinks: NavLink[] = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Specials', href: '#specials' },
  { label: 'Booking', href: '#booking' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Rewards', href: '#rewards' },
];

export const heroStats: StatItem[] = [
  { value: 4.9, suffix: '★', label: 'Rating' },
  { value: 5000, suffix: '+', label: 'Happy Customers' },
  { value: 10, suffix: '+', label: 'Years of Excellence' },
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Avocado Toast',
    description: 'Artisanal sourdough, smashed avocado, heirloom radish, poached organic egg.',
    price: 14.0,
    calories: 420,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80&fit=crop',
    badges: ['Best Seller', 'Vegetarian'],
  },
  {
    id: '2',
    name: 'Vanilla Bean Latte',
    description: 'Hand-roasted Ethiopia beans, house-made Madagascar vanilla syrup, velvet milk.',
    price: 6.5,
    calories: 180,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80&fit=crop',
    badges: ['Artisanal'],
  },
  {
    id: '3',
    name: 'Midnight Cocoa Tart',
    description: '70% dark chocolate ganache, sea salt crust, seasonal berry coulis.',
    price: 9.0,
    calories: 310,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80&fit=crop',
    badges: ['New'],
  },
  {
    id: '4',
    name: 'Harvest Grain Bowl',
    description: 'Ancient grains, roasted roots, wild arugula, lemon tahini dressing.',
    price: 16.5,
    calories: 540,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&fit=crop',
    badges: ['Vegan'],
  },
  {
    id: '5',
    name: 'Single Origin Cappuccino',
    description: 'Seasonal single-origin espresso, micro-foam, cocoa dust.',
    price: 5.5,
    calories: 120,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&fit=crop',
    badges: ['Popular'],
  },
  {
    id: '6',
    name: 'Butter Croissant Platter',
    description: 'House-baked French croissant, artisan jam trio, cultured butter.',
    price: 8.5,
    calories: 380,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&q=80&fit=crop',
    badges: ['Fresh Daily'],
  },
  {
    id: '7',
    name: 'Truffle Mushroom Panini',
    description: 'Wild mushrooms, truffle aioli, aged gruyère, sourdough press.',
    price: 15.0,
    calories: 480,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80&fit=crop',
    badges: ["Chef's Pick"],
  },
  {
    id: '8',
    name: 'Pistachio Rose Cake',
    description: 'Persian pistachio sponge, rose water cream, edible petals.',
    price: 11.0,
    calories: 350,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80&fit=crop',
    badges: ['Signature'],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sophia Chen',
    role: 'Food Blogger',
    avatar: 'SC',
    review:
      "Hungry Keya is not just a café — it's an experience. The attention to detail in every cup and dish is extraordinary.",
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    role: 'Coffee Enthusiast',
    avatar: 'MR',
    review:
      'The single-origin cappuccino here changed my understanding of coffee. Absolute perfection in every sip.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Interior Designer',
    avatar: 'EW',
    review:
      "The ambiance is stunning. It's like stepping into a curated art gallery that happens to serve incredible food.",
    rating: 5,
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Local Regular',
    avatar: 'DP',
    review:
      "I've been coming here for three years. The consistency and quality never wavers. This is my second home.",
    rating: 5,
  },
  {
    id: '5',
    name: 'Aria Patel',
    role: 'Wellness Coach',
    avatar: 'AP',
    review:
      'Finally, a café that understands the art of slow living. Every visit feels like a mini retreat.',
    rating: 5,
  },
  {
    id: '6',
    name: "James O'Brien",
    role: 'Architect',
    avatar: 'JO',
    review:
      "The design of this space is remarkable. They've created something truly special that inspires creativity.",
    rating: 5,
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80&fit=crop',
    alt: 'Café interior with warm lighting',
    width: 800,
    height: 600,
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=600&q=80&fit=crop',
    alt: 'Beautifully plated breakfast',
    width: 600,
    height: 800,
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80&fit=crop',
    alt: 'Barista crafting latte art',
    width: 800,
    height: 533,
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80&fit=crop',
    alt: 'Cozy café seating area',
    width: 600,
    height: 900,
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&fit=crop',
    alt: 'Gourmet dish presentation',
    width: 800,
    height: 600,
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80&fit=crop',
    alt: 'Rustic café counter',
    width: 600,
    height: 800,
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800&q=80&fit=crop',
    alt: 'Coffee beans close-up',
    width: 800,
    height: 600,
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80&fit=crop',
    alt: 'Morning coffee ritual',
    width: 600,
    height: 800,
  },
];

export const rewardTiers: RewardTier[] = [
  {
    name: 'Bronze',
    color: '#CD7F32',
    gradient: 'linear-gradient(135deg, #CD7F32, #E8A860, #CD7F32)',
    icon: '☕',
    benefits: [
      'Earn 1 point per dollar',
      'Free birthday drink',
      'Early menu access',
      'Monthly newsletter',
    ],
    pointsRequired: 0,
  },
  {
    name: 'Silver',
    color: '#C0C0C0',
    gradient: 'linear-gradient(135deg, #C0C0C0, #E8E8E8, #C0C0C0)',
    icon: '✨',
    benefits: [
      'Earn 2x points per dollar',
      'Free pastry every visit',
      'Priority seating',
      'Exclusive tastings',
      '10% off all orders',
    ],
    pointsRequired: 500,
  },
  {
    name: 'Gold',
    color: '#D4AF37',
    gradient: 'linear-gradient(135deg, #D4AF37, #F5D76E, #D4AF37)',
    icon: '👑',
    benefits: [
      'Earn 3x points per dollar',
      'Free drink every visit',
      'Private dining access',
      'Complimentary desserts',
      '20% off all orders',
      'Personal barista service',
    ],
    pointsRequired: 1000,
  },
];

export const timelineItems: TimelineItem[] = [
  {
    year: '2014',
    title: 'The Beginning',
    description:
      'A small dream and a single espresso machine in a cozy corner of downtown.',
  },
  {
    year: '2017',
    title: 'Growing Roots',
    description:
      'Expanded to a full kitchen, introducing our now-famous brunch menu.',
  },
  {
    year: '2020',
    title: 'Award Winning',
    description:
      'Named "Best Artisanal Café" by the National Coffee Association.',
  },
  {
    year: '2024',
    title: 'The Experience',
    description:
      'Transformed into a complete luxury dining and coffee experience.',
  },
];
