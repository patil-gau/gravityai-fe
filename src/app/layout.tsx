import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';
import { generateOrganizationSchema, generateProductSchema, generateWebsiteSchema } from '@/lib/seo';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://gravityai.app'),
  title: {
    default: 'Gravity AI - Your WhatsApp-native memory & journaling assistant',
    template: '%s | Gravity AI',
  },
  description:
    'Capture reminders, tasks, and moments by text, voice, or image. Auto-structure them, sync calendars, and get nudges—without installing another app.',
  keywords: [
    'WhatsApp AI',
    'personal assistant',
    'reminders',
    'journaling',
    'memory assistant',
    'task management',
    'calendar sync',
    'voice notes',
  ],
  authors: [{ name: 'Gravity AI' }],
  creator: 'Gravity AI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gravityai.app',
    siteName: 'Gravity AI',
    title: 'Gravity AI - Your WhatsApp-native memory & journaling assistant',
    description:
      'Capture reminders, tasks, and moments by text, voice, or image. Auto-structure them, sync calendars, and get nudges—without installing another app.',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Gravity AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gravity AI - Your WhatsApp-native memory & journaling assistant',
    description:
      'Capture reminders, tasks, and moments by text, voice, or image. Auto-structure them, sync calendars, and get nudges—without installing another app.',
    images: ['/og-default.png'],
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
  const productSchema = generateProductSchema();
  const websiteSchema = generateWebsiteSchema();

  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="product-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
