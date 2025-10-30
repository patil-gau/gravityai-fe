'use client';

import { motion } from 'framer-motion';
import { Receipt, Users, CheckSquare, Brain } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const useCases = [
  {
    icon: Receipt,
    title: 'Bills & payments',
    description:
      'Never miss a payment. Send a photo of your bill or type a reminder, and Gravity handles the rest.',
    gradient: 'from-purple-600 to-purple-500',
  },
  {
    icon: Users,
    title: 'Meetings & events',
    description:
      'Schedule meetings, set reminders, and sync everything with your calendar automatically.',
    gradient: 'from-purple-500 to-purple-400',
  },
  {
    icon: CheckSquare,
    title: 'Chores & tasks',
    description:
      'Create recurring task lists, track your progress, and get gentle nudges when needed.',
    gradient: 'from-purple-400 to-purple-300',
  },
  {
    icon: Brain,
    title: 'Personal reflection',
    description:
      'Journal your thoughts, track your mood, and get AI-powered insights into your patterns.',
    gradient: 'from-purple-600 to-purple-400',
  },
];

export default function UseCases() {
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
            Use cases
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 break-words px-2">
            See how Gravity AI fits into your daily life
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-4 sm:gap-6 sm:grid-cols-2">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full border-purple-200 bg-gradient-to-br from-white to-purple-50/50 transition-all hover:shadow-xl">
                  <CardContent className="p-6 sm:p-8">
                    <div
                      className={`mb-4 sm:mb-6 inline-flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br ${useCase.gradient} text-white shadow-lg shrink-0`}
                    >
                      <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 break-words">
                      {useCase.title}
                    </h3>
                    <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 break-words">{useCase.description}</p>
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
