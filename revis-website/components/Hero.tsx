import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface HeroProps {
  locale: string
  t: any
}

export default function Hero({ locale, t }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-revis-green to-revis-darkgreen text-white pt-24 pb-16 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t.hero.title}
            </h1>
            <p className="text-xl mb-2 text-gray-200">
              {t.hero.subtitle}
            </p>
            <p className="text-lg mb-8 text-gray-300">
              {t.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/${locale}#pricing`}
                className="bg-white text-revis-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                {t.hero.cta}
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link
                href={`/${locale}#services`}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-revis-green transition-colors inline-flex items-center justify-center"
              >
                {t.hero.learnMore}
              </Link>
            </div>
          </div>
          
          <div className="relative">
            {/* Placeholder for motor image or illustration */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border-2 border-white/20">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-3xl font-bold">9+</div>
                  <div className="text-sm text-gray-200">Years Experience</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-3xl font-bold">9</div>
                  <div className="text-sm text-gray-200">Specialists</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-3xl font-bold">60%</div>
                  <div className="text-sm text-gray-200">Cost Savings</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-3xl font-bold">EU</div>
                  <div className="text-sm text-gray-200">Wide Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
