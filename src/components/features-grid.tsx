'use client';

import { motion } from 'framer-motion';
import {
  Bell,
  List,
  Calendar as CalendarIcon,
  Mic,
  Image,
  Globe,
  BookOpen,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Bell,
    title: 'Reminders & recurring tasks',
    description: 'Set one-time reminders or recurring tasks with natural language.',
  },
  {
    icon: List,
    title: 'Lists & notes',
    description: 'Create and manage lists, notes, and quick captures.',
  },
  {
    icon: CalendarIcon,
    title: 'Google Calendar sync',
    description: 'Seamlessly sync events and reminders with your calendar.',
  },
  {
    icon: Mic,
    title: 'Voice → text',
    description: 'Send voice notes and let AI transcribe and structure them.',
  },
  {
    icon: Image,
    title: 'Image → reminder',
    description: 'Send photos of bills, receipts, or notes and get reminders.',
  },
  {
    icon: Globe,
    title: 'Multi-language support',
    description: 'Works in multiple languages—chat in your preferred language.',
  },
  {
    icon: BookOpen,
    title: 'AI Journaling',
    description:
      'Daily summaries, mood tags, and trends. Your personal journaling assistant.',
    highlight: true,
  },
];

export default function FeaturesGrid() {
  return (
    <section className="bg-background px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl break-words">
            Powerful features
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 break-words px-2">
            Everything you need to stay organized and remember what matters
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <Card
                  className={`h-full transition-all hover:shadow-xl ${
                    feature.highlight
                      ? 'border-2 border-purple-600 bg-gradient-to-br from-purple-50 to-white'
                      : 'border-purple-200'
                  }`}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div
                      className={`mb-3 sm:mb-4 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl shrink-0 ${
                        feature.highlight
                          ? 'bg-gradient-purple text-white'
                          : 'bg-purple-100 text-purple-600'
                      } transition-all hover:scale-110`}
                    >
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 break-words">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 break-words">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
