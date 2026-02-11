'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'

interface PricingProps {
  locale: string
  t: any
}

export default function Pricing({ locale, t }: PricingProps) {
  const pricingTiers = [
    {
      id: 'motor_small',
      name: t.pricing.motor_small.title,
      price: t.pricing.motor_small.price,
      description: t.pricing.motor_small.desc,
      features: t.pricing.motor_small.features,
      highlighted: false
    },
    {
      id: 'motor_medium',
      name: t.pricing.motor_medium.title,
      price: t.pricing.motor_medium.price,
      description: t.pricing.motor_medium.desc,
      features: t.pricing.motor_medium.features,
      highlighted: true
    },
    {
      id: 'motor_large',
      name: t.pricing.motor_large.title,
      price: t.pricing.motor_large.price,
      description: t.pricing.motor_large.desc,
      features: t.pricing.motor_large.features,
      highlighted: false
    }
  ]

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.pricing.title}
          </h2>
          <p className="text-xl text-gray-600">
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-lg p-8 ${
                tier.highlighted
                  ? 'bg-revis-green text-white shadow-2xl scale-105'
                  : 'bg-gray-50 shadow-md'
              }`}
            >
              <h3 className={`text-2xl font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {tier.name}
              </h3>
              <p className={`mb-4 ${tier.highlighted ? 'text-gray-200' : 'text-gray-600'}`}>
                {tier.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold">€{tier.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check size={20} className={`flex-shrink-0 mt-0.5 ${tier.highlighted ? 'text-white' : 'text-revis-green'}`} />
                    <span className={tier.highlighted ? 'text-gray-100' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/checkout?service=${tier.id}&price=${tier.price}`}
                className={`block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                  tier.highlighted
                    ? 'bg-white text-revis-green hover:bg-gray-100'
                    : 'bg-revis-green text-white hover:bg-revis-darkgreen'
                }`}
              >
                {t.hero.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
