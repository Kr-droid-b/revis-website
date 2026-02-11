import { useRouter } from 'next/router'
import Head from 'next/head'
import { FaCheckCircle } from 'react-icons/fa'
import { translations } from '../lib/translations'

export default function Success() {
  const router = useRouter()
  const { locale } = router
  const t = translations[locale as keyof typeof translations] || translations.bg

  const messages = {
    bg: {
      title: 'Благодарим за абонамента!',
      message: 'Вашият абонамент беше активиран успешно. Ще получите потвърждение на имейл адреса си.',
      button: 'Обратно към начало',
      next: 'Следващи стъпки:',
      step1: 'Ще получите имейл с детайли за абонамента',
      step2: 'Нашият екип ще се свърже с вас в рамките на 24 часа',
      step3: 'Запазете първата си профилактична проверка',
    },
    en: {
      title: 'Thank you for subscribing!',
      message: 'Your subscription has been activated successfully. You will receive a confirmation email.',
      button: 'Back to Home',
      next: 'Next steps:',
      step1: 'You will receive an email with subscription details',
      step2: 'Our team will contact you within 24 hours',
      step3: 'Schedule your first preventive maintenance check',
    },
    de: {
      title: 'Vielen Dank für Ihr Abonnement!',
      message: 'Ihr Abonnement wurde erfolgreich aktiviert. Sie erhalten eine Bestätigungs-E-Mail.',
      button: 'Zurück zur Startseite',
      next: 'Nächste Schritte:',
      step1: 'Sie erhalten eine E-Mail mit Abonnementdetails',
      step2: 'Unser Team wird Sie innerhalb von 24 Stunden kontaktieren',
      step3: 'Planen Sie Ihre erste Präventivwartung',
    },
  }

  const msg = messages[locale as keyof typeof messages] || messages.bg

  return (
    <>
      <Head>
        <title>{msg.title} - Revis 2015</title>
      </Head>

      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8 text-center">
          <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-6" />
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{msg.title}</h1>
          <p className="text-gray-600 mb-8">{msg.message}</p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-bold text-lg mb-4">{msg.next}</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="bg-revis-green text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                <span>{msg.step1}</span>
              </li>
              <li className="flex items-start">
                <span className="bg-revis-green text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                <span>{msg.step2}</span>
              </li>
              <li className="flex items-start">
                <span className="bg-revis-green text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                <span>{msg.step3}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => router.push('/')}
              className="w-full bg-revis-green text-white py-3 rounded-lg font-semibold hover:bg-revis-green/90 transition"
            >
              {msg.button}
            </button>
            
            <div className="text-gray-600 text-sm">
              {locale === 'bg' ? 'Контакт:' : locale === 'de' ? 'Kontakt:' : 'Contact:'} 
              <a href="tel:+359888673925" className="text-revis-green hover:underline ml-2">+359 888 673 925</a>
              {' | '}
              <a href="mailto:revisruse@abv.bg" className="text-revis-green hover:underline">revisruse@abv.bg</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
