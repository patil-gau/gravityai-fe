'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Wand2, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const steps = [
  {
    icon: MessageSquare,
    title: 'Message Gravity on WhatsApp',
    description:
      'Send a text, voice note, or image—just like chatting with a friend.',
    gradient: 'from-purple-600 to-purple-500',
  },
  {
    icon: Wand2,
    title: 'AI extracts reminder or journal',
    description:
      'Our AI understands context and automatically structures your input.',
    gradient: 'from-purple-500 to-purple-400',
  },
  {
    icon: Calendar,
    title: 'We schedule, sync, and nudge you',
    description:
      'Get reminders, sync with Google Calendar, and never miss a thing.',
    gradient: 'from-purple-400 to-purple-300',
  },
];

export default function HowItWorks() {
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
            How it works
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 break-words px-2">
            Three simple steps to transform your WhatsApp into a powerful
            assistant
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-purple-200 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl transition-all">
                  <CardContent className="p-6 sm:p-8">
                    <div
                      className={`mb-4 sm:mb-6 inline-flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br ${step.gradient} text-white shadow-lg shrink-0`}
                    >
                      <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 break-words">
                      {step.title}
                    </h3>
                    <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 break-words">{step.description}</p>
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
