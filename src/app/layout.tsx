import type { Metadata } from 'next';
import { CartProvider } from '@/components/context/cart-context';
import { SiteHeader } from '@/components/navigation/site-header';
import { SiteFooter } from '@/components/navigation/site-footer';
import { Preloader } from '@/components/navigation/site-preloader';
import { PreloaderProvider } from '@/components/context/preloader-context';
import { CustomerAuthProvider } from '@/components/context/auth-context';
import { AnnouncementModal } from '@/components/navigation/announcement';
import { JsonLd } from '@/components/seo/json-ld';
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/seo/schema';
import '@/styles/global.css';

export const metadata: Metadata = {
  title: 'Good Fills | Homemade Products & Artisanal Foods in Bengaluru',
  description: 'Small-batch homemade food products, traditional baby nutrition, skincare, and bath essentials handcrafted fresh to order in Bengaluru. Delivery across India.',
  keywords: [
    'Good Fills',
    'homemade products Bengaluru',
    'homemade food products in Bangalore',
    'traditional ragi porridge',
    'kids bath powder',
    'herbal ubtan Bengaluru',
    'homemade protein powder',
    'filter coffee powder Bangalore',
    'pure mountain honey',
    'made to order food India'
  ],
  authors: [{ name: 'Good Fills' }],
  metadataBase: new URL('https://thegoodfills.com'),
  alternates: {
    canonical: 'https://thegoodfills.com',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Good Fills | Homemade Products & Artisanal Foods in Bengaluru',
    description: 'Small-batch homemade food products, traditional baby nutrition, skincare, and bath essentials handcrafted fresh to order in Bengaluru. Delivery across India.',
    url: 'https://thegoodfills.com',
    siteName: 'Good Fills',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 400,
        alt: 'Good Fills Homemade Products Bengaluru',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Good Fills | Homemade Products & Artisanal Foods in Bengaluru',
    description: 'Small-batch homemade food products, traditional baby nutrition, skincare, and bath essentials handcrafted fresh to order in Bengaluru.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icons/icon-192x192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <JsonLd data={[organizationSchema, websiteSchema]} />
      </head>
      <body>
        <PreloaderProvider>
          <CustomerAuthProvider>
            <CartProvider>
              <Preloader />
              <AnnouncementModal />
              <SiteHeader />
              {children}
              <SiteFooter />
            </CartProvider>
          </CustomerAuthProvider>
        </PreloaderProvider>
      </body>
    </html>
  );
}
