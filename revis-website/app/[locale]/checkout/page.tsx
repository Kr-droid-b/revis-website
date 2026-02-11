'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { loadStripe } from '@stripe/stripe-js'
import { Check } from 'lucide-react'

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function CheckoutPage({ params }: { params: { locale: string } }) {
  const { locale } = params
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const service = searchParams.get('service') || ''
  const price = searchParams.get('price') || '0'
  const type = searchParams.get('type') || 'onetime'

  const [loading, setLoading] = useState(false)
  const [expressShipping, setExpressShipping] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    motorType: '',
    motorBrand: '',
    motorPower: '',
    motorDiameter: '',
    problemDescription: ''
  })

  const [t, setT] = useState<any>(null)

  useEffect(() => {
    // Load translations
    fetch(`/locales/${locale}.json`)
      .then(res => res.json())
      .then(data => setT(data))
  }, [locale])

  if (!t) return <div>Loading...</div>

  const totalPrice = parseInt(price) + (expressShipping ? 30 : 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Create checkout session
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service,
          price: totalPrice,
          type,
          locale,
          customerData: formData,
          expressShipping
        }),
      })

      const { sessionId } = await response.json()
      
      // Redirect to Stripe Checkout
      const stripe = await stripePromise
      if (stripe) {
        const { error } = await stripe.redirectToCheckout({ sessionId })
        if (error) {
          console.error('Stripe error:', error)
        }
      }
    } catch (error) {
      console.error('Checkout error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header locale={locale} t={t} />
      <main className="pt-24 pb-16 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{t.checkout.title}</h1>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">{t.checkout.orderSummary}</h2>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t.checkout.item}:</span>
                    <span className="font-semibold">{service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t.checkout.price}:</span>
                    <span className="font-semibold">€{price}</span>
                  </div>
                  {expressShipping && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Express:</span>
                      <span className="font-semibold">€30</span>
                    </div>
                  )}
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>{t.checkout.total}:</span>
                    <span>€{totalPrice}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
                {/* Customer Info */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">{t.checkout.customerInfo}</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder={t.checkout.name}
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                    />
                    <input
                      type="email"
                      placeholder={t.checkout.email}
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                    />
                    <input
                      type="tel"
                      placeholder={t.checkout.phone}
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder={t.checkout.company}
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder={t.checkout.country}
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent md:col-span-2"
                    />
                  </div>
                </div>

                {/* Motor Info (only for motor services) */}
                {!service.includes('maintenance') && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t.checkout.motorInfo}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder={t.checkout.motorType}
                        value={formData.motorType}
                        onChange={(e) => setFormData({...formData, motorType: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder={t.checkout.motorBrand}
                        value={formData.motorBrand}
                        onChange={(e) => setFormData({...formData, motorBrand: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder={t.checkout.motorPower}
                        value={formData.motorPower}
                        onChange={(e) => setFormData({...formData, motorPower: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder={t.checkout.motorDiameter}
                        value={formData.motorDiameter}
                        onChange={(e) => setFormData({...formData, motorDiameter: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent"
                      />
                      <textarea
                        placeholder={t.checkout.problemDescription}
                        rows={3}
                        value={formData.problemDescription}
                        onChange={(e) => setFormData({...formData, problemDescription: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-revis-green focus:border-transparent md:col-span-2"
                      />
                    </div>
                  </div>
                )}

                {/* Shipping */}
                {!service.includes('maintenance') && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t.checkout.shippingMethod}</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={expressShipping}
                          onChange={() => setExpressShipping(true)}
                          className="w-4 h-4 text-revis-green"
                        />
                        <span>{t.checkout.expressShipping}</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={!expressShipping}
                          onChange={() => setExpressShipping(false)}
                          className="w-4 h-4 text-revis-green"
                        />
                        <span>{t.checkout.standardShipping}</span>
                      </label>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-revis-green text-white py-3 px-6 rounded-lg font-semibold hover:bg-revis-darkgreen transition-colors disabled:opacity-50"
                >
                  {loading ? t.checkout.processing : t.checkout.payNow}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer locale={locale} t={t} />
    </>
  )
}
