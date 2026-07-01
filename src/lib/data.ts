import type { MenuItem, Testimonial, GalleryImage, RewardTier, NavLink, TimelineItem, StatItem } from '@/types';

export const navLinks: NavLink[] = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Specials', href: '#specials' },
  { label: 'Booking', href: '#booking' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Rewards', href: '#rewards' },
];

export const heroStats: StatItem[] = [
  { value: 4.8, suffix: '★', label: 'Rating' },
  { value: 5000, suffix: '+', label: 'Happy Customers' },
  { value: 6, suffix: '+', label: 'Years of Service' },
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Crispy Chicken Nuggets',
    description: 'Crispy, golden-fried chicken nuggets served hot with a side of house-made dipping sauce.',
    price: 59.0,
    calories: 280,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80&fit=crop',
    badges: ['Best Seller', 'Freshly Fried'],
  },
  {
    id: '2',
    name: 'Cheese Chicken Burger',
    description: 'Juicy chicken patty grilled to perfection, topped with melted cheese, fresh lettuce, and burger sauce.',
    price: 69.0,
    calories: 420,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80&fit=crop',
    badges: ['Cheesy', 'Student Favorite'],
  },
  {
    id: '3',
    name: 'Steamed Chicken Momos',
    description: 'Classic Tibetan steamed momos filled with seasoned minced chicken, served with spicy red chutney.',
    price: 49.0,
    calories: 220,
    category: 'momos',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebedd0b4a1b?w=600&q=80&fit=crop',
    badges: ['Signature'],
  },
  {
    id: '4',
    name: 'Pan-Fried Gravy Momos',
    description: 'Pan-seared chicken momos tossed in a delicious spicy and savory garlic gravy sauce.',
    price: 79.0,
    calories: 310,
    category: 'momos',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80&fit=crop',
    badges: ['Chef Special', 'Spicy'],
  },
  {
    id: '5',
    name: 'Hungry Special Mixed Sizzler',
    description: 'A hot sizzling platter served with seasoned rice, chicken steak, french fries, and grilled veggies in sizzler sauce.',
    price: 159.0,
    calories: 680,
    category: 'sizzlers',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80&fit=crop',
    badges: ['Must Try', 'Premium'],
  },
  {
    id: '6',
    name: 'Butter Corn Rice with Crispy Side',
    description: 'Buttery rice tossed with sweet corn kernels, served with a choice of crispy chicken or paneer bites.',
    price: 109.0,
    calories: 490,
    category: 'rice',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80&fit=crop',
    badges: ['New', 'Satisfying'],
  },
  {
    id: '7',
    name: 'Chicken Kosha & Indian Pulao Combo',
    description: 'Traditional aromatic sweet basmati pulao served with two pieces of slow-cooked spicy Chicken Kosha.',
    price: 129.0,
    calories: 620,
    category: 'rice',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80&fit=crop',
    badges: ['Traditional', 'Popular'],
  },
  {
    id: '8',
    name: 'Blue Lagoon Mocktail',
    description: 'A refreshing and vibrant blue mocktail with blue curacao, lime juice, mint leaves, and club soda.',
    price: 49.0,
    calories: 90,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80&fit=crop',
    badges: ['Refreshing', 'Cold'],
  },
  {
    id: '9',
    name: 'Belgian Cold Coffee',
    description: 'Rich and creamy blended cold coffee made with premium cocoa and chilled espresso, topped with chocolate syrup.',
    price: 59.0,
    calories: 210,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80&fit=crop',
    badges: ['Best Seller'],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sneha Sen',
    role: 'Kolkata Food Blogger',
    avatar: 'SS',
    review:
      "Hungry Keya is not just a café — it's an experience. The chicken momos and mixed sizzler are absolutely delicious and so affordable!",
    rating: 5,
  },
  {
    id: '2',
    name: 'Rohan Banerjee',
    role: 'Local Guide',
    avatar: 'RB',
    review:
      'The pan-fried gravy momos here changed my understanding of fast food. Perfect spice levels and amazing quality.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Ananya Dey',
    role: 'College Student',
    avatar: 'AD',
    review:
      "The ambiance is stunning. It's the perfect pocket-friendly hangout spot for friends near New Barrackpore station.",
    rating: 5,
  },
  {
    id: '4',
    name: 'Sourav Dutta',
    role: 'Local Regular',
    avatar: 'SD',
    review:
      "I've been coming here for years. The consistency and quality of their rice combos never waver. This is my second home.",
    rating: 5,
  },
  {
    id: '5',
    name: 'Tanusree Mitra',
    role: 'Freelance Writer',
    avatar: 'TM',
    review:
      'Finally, a café that understands the perfect balance of budget and premium vibes. The cold coffee is a must-try.',
    rating: 5,
  },
  {
    id: '6',
    name: 'Arpan Das',
    role: 'Interior Designer',
    avatar: 'AD',
    review:
      "The warm lighting and cozy layout of this space are remarkable. They've created something truly welcoming.",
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
