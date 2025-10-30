import { DefaultSeoProps } from 'next-seo';

const config: DefaultSeoProps = {
  defaultTitle: 'Gravity AI - Your WhatsApp-native memory & journaling assistant',
  titleTemplate: '%s | Gravity AI',
  description:
    'Capture reminders, tasks, and moments by text, voice, or image. Auto-structure them, sync calendars, and get nudges—without installing another app.',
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
    handle: '@gravityai',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'theme-color',
      content: '#6E46FF',
    },
  ],
};

export default config;
