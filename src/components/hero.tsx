'use client';

import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-32">
      {/* Gradient background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-purple opacity-20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-purple opacity-20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl break-words"
            >
              Your WhatsApp-native{' '}
              <span className="text-gradient-purple">memory & journaling</span>{' '}
              assistant.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-gray-600 break-words"
            >
              Capture reminders, tasks, and moments by text, voice, or image.
              Auto-structure them, sync calendars, and get nudges—without
              installing another app.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 sm:mt-10 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Button size="lg" className="group w-full sm:w-auto">
                Try on WhatsApp
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="group w-full sm:w-auto">
                <Play className="mr-2 h-4 w-4" />
                See how it works
              </Button>
            </motion.div>
          </motion.div>

          {/* WhatsApp Message Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative flex justify-center lg:justify-end mt-8 lg:mt-0"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-none"
            >
              {/* Phone mockup */}
              <div className="relative rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-4 shadow-2xl ring-1 ring-gray-200 overflow-hidden">
                <div className="rounded-xl sm:rounded-2xl bg-gray-900 p-1 sm:p-2">
                  {/* WhatsApp header */}
                  <div className="flex items-center gap-2 sm:gap-3 rounded-t-lg sm:rounded-t-xl bg-[#075E54] px-3 sm:px-4 py-2 sm:py-3">
                    <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white/20 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="h-2 sm:h-3 w-20 sm:w-24 rounded bg-white/30" />
                      <div className="mt-1 h-1.5 sm:h-2 w-12 sm:w-16 rounded bg-white/20" />
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="space-y-2 sm:space-y-3 bg-[#ECE5DD] p-2 sm:p-4">
                    {/* User message */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                      className="ml-auto max-w-[85%] sm:max-w-[80%] rounded-xl sm:rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-3 sm:px-4 py-1.5 sm:py-2 shadow-sm"
                    >
                      <p className="text-xs sm:text-sm text-gray-800 break-words">
                        Remind me to pay electricity bill
                      </p>
                    </motion.div>

                    {/* AI reply */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2 }}
                      className="mr-auto max-w-[85%] sm:max-w-[80%] rounded-xl sm:rounded-2xl rounded-tl-sm bg-white px-3 sm:px-4 py-1.5 sm:py-2 shadow-sm"
                    >
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-purple-600 shrink-0" />
                        <p className="text-xs sm:text-sm text-gray-800 break-words">
                          Reminder set for the 5th
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Purple glow effect */}
              <div className="absolute inset-0 -z-10 rounded-2xl sm:rounded-3xl bg-gradient-purple opacity-20 blur-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
