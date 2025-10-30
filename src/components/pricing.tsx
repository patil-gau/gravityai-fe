'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for trying out Gravity AI',
    features: [
      'Basic reminders',
      'Voice notes',
      'Image reminders',
      'Basic journaling',
      'Up to 50 entries/month',
    ],
    cta: 'Get started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    description: 'For power users who want everything',
    features: [
      'Unlimited reminders',
      'Google Calendar sync',
      'Advanced AI journaling',
      'Mood tracking & trends',
      'Unlimited entries',
      'Priority support',
      'Early access to features',
    ],
    cta: 'Upgrade to Pro',
    popular: true,
  },
];

export default function Pricing() {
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
            Pricing
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 break-words">
            Choose the plan that works for you
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 md:grid-cols-2 lg:max-w-4xl lg:mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                className={`h-full ${
                  plan.popular
                    ? 'border-2 border-purple-600 shadow-xl sm:scale-105'
                    : 'border-purple-200'
                }`}
              >
                {plan.popular && (
                  <div className="rounded-t-2xl bg-gradient-purple px-4 py-2 text-center text-sm font-medium text-white">
                    Most Popular
                  </div>
                )}
                <CardHeader className={plan.popular ? '' : 'pt-6'}>
                  <CardTitle className="text-xl sm:text-2xl break-words">{plan.name}</CardTitle>
                  <div className="mt-3 sm:mt-4 flex items-baseline">
                    <span className="text-3xl sm:text-4xl font-bold break-words">{plan.price}</span>
                    {plan.period && (
                      <span className="ml-2 text-sm sm:text-base text-gray-600 break-words">{plan.period}</span>
                    )}
                  </div>
                  <CardDescription className="mt-2 break-words">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 sm:space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-purple-600 mt-0.5" />
                        <span className="text-sm sm:text-base text-gray-600 break-words">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-6 sm:mt-8 w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
