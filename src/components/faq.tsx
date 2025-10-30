'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How do I get started with Gravity AI?',
    answer:
      'Simply message Gravity AI on WhatsApp to get started. No app installation required—just start chatting!',
  },
  {
    question: 'Does Gravity AI work offline?',
    answer:
      'Gravity AI requires an internet connection to process your messages and sync with your calendar. However, you can send messages anytime, and they will be processed when connected.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes, we take your privacy seriously. All messages are encrypted, and we never share your data with third parties. Your information is stored securely and only used to provide the service.',
  },
  {
    question: 'Can I sync with other calendar apps besides Google Calendar?',
    answer:
      'Currently, we support Google Calendar sync. We are working on adding support for other calendar providers in the future.',
  },
  {
    question: 'How accurate is the AI journaling feature?',
    answer:
      'Our AI journaling uses advanced natural language processing to understand context and extract meaningful insights. It learns from your patterns to provide more accurate summaries and mood tracking over time.',
  },
  {
    question: 'What languages are supported?',
    answer:
      'Gravity AI supports multiple languages including English, Spanish, French, German, Portuguese, Hindi, and more. We are continuously adding support for additional languages.',
  },
];

export default function FAQ() {
  return (
    <section className="bg-background px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl break-words">
            Frequently asked questions
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 break-words px-2">
            Everything you need to know about Gravity AI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 sm:mt-16"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-sm sm:text-base break-words">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base break-words">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
