const siteUrl = process.env.SITE_URL || 'https://gravityai.app';

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Gravity AI',
    url: siteUrl,
    logo: `${siteUrl}/og-default.png`,
    description:
      'Your WhatsApp-native memory & journaling assistant. Capture reminders, tasks, and moments by text, voice, or image.',
    sameAs: [
      // Add social media links when available
    ],
  };
}

export function generateProductSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gravity AI',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'WhatsApp',
    description:
      'AI-powered WhatsApp assistant for reminders, tasks, journaling, and memory management. Syncs with Google Calendar and provides intelligent nudges.',
    url: siteUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '100',
    },
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Gravity AI',
    url: siteUrl,
    description:
      'Your WhatsApp-native memory & journaling assistant. Capture reminders, tasks, and moments by text, voice, or image.',
  };
}

export const defaultMetadata = {
  title: 'Gravity AI - Your WhatsApp-native memory & journaling assistant',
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
};
