'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CheckCircle } from 'lucide-react'

export default function SuccessPage({ params }: { params: { locale: string } }) {
  const { locale } = params
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  
  const [t, setT] = useState<any>(null)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    // Load translations
    fetch(`/locales/${locale}.json`)
      .then(res => res.json())
      .then(data => setT(data))

    // Fetch session details
    if (sessionId) {
      fetch(`/api/session?session_id=${sessionId}`)
        .then(res => res.json())
        .then(data => setSession(data))
    }
  }, [locale, sessionId])

  if (!t) return <div>Loading...</div>

  return (
    <>
      <Header locale={locale} t={t} />
      <main className="pt-24 pb-16 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {t.success.title}
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              {t.success.message}
            </p>

            {session && (
              <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                <p className="mb-2">
                  <span className="font-semibold">{t.success.orderNumber}:</span>{' '}
                  {sessionId}
                </p>
                <p className="mb-4">
                  <span className="font-semibold">{t.success.email}:</span>{' '}
                  {session.customer_email}
                </p>
              </div>
            )}

            <div className="bg-blue-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {t.success.nextSteps}
              </h2>
              <ol className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-3">
                  <span className="font-semibold text-revis-green">1.</span>
                  <span>{t.success.step1}</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="font-semibold text-revis-green">2.</span>
                  <span>{t.success.step2}</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="font-semibold text-revis-green">3.</span>
                  <span>{t.success.step3}</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="font-semibold text-revis-green">4.</span>
                  <span>{t.success.step4}</span>
                </li>
              </ol>
            </div>

            <Link
              href={`/${locale}`}
              className="inline-block bg-revis-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-revis-darkgreen transition-colors"
            >
              {t.success.backHome}
            </Link>
          </div>
        </div>
      </main>
      <Footer locale={locale} t={t} />
    </>
  )
}
