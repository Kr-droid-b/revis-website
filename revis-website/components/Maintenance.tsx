'use client'

import Link from 'next/link'
import { Check, Star } from 'lucide-react'

interface MaintenanceProps {
  locale: string
  t: any
}

export default function Maintenance({ locale, t }: MaintenanceProps) {
  const plans = [
    {
      id: 'bronze',
      name: t.maintenance.bronze.title,
      price: t.maintenance.bronze.price,
      period: t.maintenance.bronze.period,
      features: t.maintenance.bronze.features,
      popular: false
    },
    {
      id: 'silver',
      name: t.maintenance.silver.title,
      price: t.maintenance.silver.price,
      period: t.maintenance.silver.period,
      features: t.maintenance.silver.features,
      popular: true,
      badge: t.maintenance.silver.popular
    },
    {
      id: 'gold',
      name: t.maintenance.gold.title,
      price: t.maintenance.gold.price,
      period: t.maintenance.gold.period,
      features: t.maintenance.gold.features,
      popular: false
    }
  ]

  return (
    <section id="maintenance" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.maintenance.title}
          </h2>
          <p className="text-xl text-gray-600">
            {t.maintenance.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-lg p-8 relative ${
                plan.popular
                  ? 'bg-white border-2 border-revis-green shadow-2xl scale-105'
                  : 'bg-white shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-revis-green text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star size={16} fill="white" />
                    <span>{plan.badge}</span>
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">€{plan.price}</span>
                <span className="text-gray-600">/{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check size={20} className="flex-shrink-0 mt-0.5 text-revis-green" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/checkout?service=maintenance_${plan.id}&price=${plan.price}&type=subscription`}
                className={`block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-revis-green text-white hover:bg-revis-darkgreen'
                    : 'bg-gray-100 text-revis-green hover:bg-gray-200'
                }`}
              >
                {t.maintenance.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
