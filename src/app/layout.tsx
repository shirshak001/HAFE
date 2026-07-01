import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter, Poppins } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F8F5F2',
};

export const metadata: Metadata = {
  title: 'Hungry Keya | Artisanal Coffee & Luxury Living',
  description:
    'Experience handcrafted coffee, mouthwatering meals, and a cozy atmosphere designed for slow living and artisanal excellence.',
  keywords: [
    'café',
    'coffee',
    'artisanal',
    'luxury dining',
    'brunch',
    'Hungry Keya',
    'specialty coffee',
  ],
  authors: [{ name: 'Hungry Keya' }],
  openGraph: {
    title: 'Hungry Keya | Artisanal Coffee & Luxury Living',
    description:
      'Experience handcrafted coffee, mouthwatering meals, and a cozy atmosphere designed for slow living and artisanal excellence.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Hungry Keya',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hungry Keya | Artisanal Coffee & Luxury Living',
    description:
      'Experience handcrafted coffee, mouthwatering meals, and a cozy atmosphere.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Hungry Keya',
  description: 'A cozy, student-friendly pocket restaurant and cafe in New Barrackpore, Kolkata.',
  servesCuisine: ['Fast Food', 'Continental', 'Indian', 'Momos', 'Sizzlers'],
  priceRange: '₹',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '5000',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '109, E Station Rd, Bhattacharya Pada, Chandra Pally',
    addressLocality: 'New Barrackpore',
    addressRegion: 'Kolkata, West Bengal',
    postalCode: '700131',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      opens: '16:00',
      closes: '23:00',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${poppins.variable}`}
    >
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
