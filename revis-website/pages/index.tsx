import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { translations } from '../lib/translations'
import { FaMotorcycle, FaCog, FaCar, FaTools, FaCheckCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook } from 'react-icons/fa'

export default function Home() {
  const router = useRouter()
  const { locale } = router
  const t = translations[locale as keyof typeof translations] || translations.bg

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    serviceType: 'rewinding',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      alert(locale === 'bg' ? 'Благодарим! Ще се свържем с вас скоро.' : locale === 'de' ? 'Danke! Wir werden uns bald bei Ihnen melden.' : 'Thank you! We will contact you soon.')
      setFormData({ name: '', email: '', phone: '', message: '', serviceType: 'rewinding' })
    }
  }

  const changeLanguage = (newLocale: string) => {
    router.push(router.pathname, router.asPath, { locale: newLocale })
  }

  return (
    <>
      <Head>
        <title>Revis 2015 - {t.hero.title}</title>
        <meta name="description" content={t.hero.subtitle} />
        <meta name="keywords" content="electric motor rewinding, motor repair, Bulgaria, Germany, Austria, elektromotor neuwicklung, пренавиване на електродвигатели" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <span className="text-3xl font-bold text-revis-green">РЕВИС</span>
              <span className="ml-2 text-sm text-revis-grey hidden sm:block">{t.footer.description}</span>
            </div>
            
            <div className="flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-revis-green">{t.nav.services}</a>
              <a href="#pricing" className="text-gray-700 hover:text-revis-green">{t.nav.subscriptions}</a>
              <a href="#contact" className="text-gray-700 hover:text-revis-green">{t.nav.contact}</a>
              
              <div className="flex space-x-2 border-l pl-4">
                <button onClick={() => changeLanguage('bg')} className={`px-2 py-1 rounded ${locale === 'bg' ? 'bg-revis-green text-white' : 'text-gray-600'}`}>БГ</button>
                <button onClick={() => changeLanguage('en')} className={`px-2 py-1 rounded ${locale === 'en' ? 'bg-revis-green text-white' : 'text-gray-600'}`}>EN</button>
                <button onClick={() => changeLanguage('de')} className={`px-2 py-1 rounded ${locale === 'de' ? 'bg-revis-green text-white' : 'text-gray-600'}`}>DE</button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t.hero.title}</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">{t.hero.subtitle}</p>
          <div className="flex justify-center space-x-4">
            <a href="#contact" className="bg-white text-revis-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              {t.hero.cta}
            </a>
            <a href="#services" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-revis-green transition">
              {t.hero.ctaSecondary}
            </a>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <div className="text-3xl font-bold">9+</div>
              <div className="text-sm">{locale === 'bg' ? 'Години опит' : locale === 'de' ? 'Jahre Erfahrung' : 'Years Experience'}</div>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-sm">{locale === 'bg' ? 'Ремонтирани мотора' : locale === 'de' ? 'Reparierte Motoren' : 'Motors Repaired'}</div>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <div className="text-3xl font-bold">24h</div>
              <div className="text-sm">{locale === 'bg' ? 'Експресна услуга' : locale === 'de' ? 'Express-Service' : 'Express Service'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-revis-green">{t.services.title}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaMotorcycle className="text-5xl text-revis-green mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.services.rewinding.title}</h3>
              <p className="text-gray-600">{t.services.rewinding.desc}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaCog className="text-5xl text-revis-green mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.services.repair.title}</h3>
              <p className="text-gray-600">{t.services.repair.desc}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaCar className="text-5xl text-revis-green mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.services.auto.title}</h3>
              <p className="text-gray-600">{t.services.auto.desc}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaTools className="text-5xl text-revis-green mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.services.winding.title}</h3>
              <p className="text-gray-600">{t.services.winding.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-revis-green">{t.pricing.title}</h2>
          <p className="text-center text-gray-600 mb-12">{t.pricing.shipping}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-2 border-gray-200 rounded-lg p-8 hover:border-revis-green transition">
              <h3 className="text-2xl font-bold mb-2">{t.pricing.small.title}</h3>
              <p className="text-gray-600 mb-4">{t.pricing.small.size}</p>
              <div className="text-4xl font-bold text-revis-green mb-6">{t.pricing.small.price}</div>
              <ul className="space-y-3">
                {t.pricing.small.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-center">
                    <FaCheckCircle className="text-revis-green mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="block mt-6 bg-revis-green text-white text-center py-3 rounded-lg hover:bg-revis-green/90 transition">
                {t.hero.cta}
              </a>
            </div>

            <div className="border-2 border-revis-green rounded-lg p-8 relative transform scale-105 shadow-xl">
              <div className="absolute top-0 right-0 bg-revis-green text-white px-4 py-1 rounded-bl-lg text-sm">
                {locale === 'bg' ? 'Популярно' : locale === 'de' ? 'Beliebt' : 'Popular'}
              </div>
              <h3 className="text-2xl font-bold mb-2">{t.pricing.medium.title}</h3>
              <p className="text-gray-600 mb-4">{t.pricing.medium.size}</p>
              <div className="text-4xl font-bold text-revis-green mb-6">{t.pricing.medium.price}</div>
              <ul className="space-y-3">
                {t.pricing.medium.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-center">
                    <FaCheckCircle className="text-revis-green mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="block mt-6 bg-revis-green text-white text-center py-3 rounded-lg hover:bg-revis-green/90 transition">
                {t.hero.cta}
              </a>
            </div>

            <div className="border-2 border-gray-200 rounded-lg p-8 hover:border-revis-green transition">
              <h3 className="text-2xl font-bold mb-2">{t.pricing.large.title}</h3>
              <p className="text-gray-600 mb-4">{t.pricing.large.size}</p>
              <div className="text-4xl font-bold text-revis-green mb-6">{t.pricing.large.price}</div>
              <ul className="space-y-3">
                {t.pricing.large.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-center">
                    <FaCheckCircle className="text-revis-green mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="block mt-6 bg-revis-green text-white text-center py-3 rounded-lg hover:bg-revis-green/90 transition">
                {t.hero.cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Subscriptions Section */}
      <section id="subscriptions" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-revis-green">{t.subscriptions.title}</h2>
          <p className="text-center text-gray-600 mb-12">{t.subscriptions.subtitle}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-2">{t.subscriptions.bronze.name}</h3>
              <div className="text-4xl font-bold text-revis-green mb-6">{t.subscriptions.bronze.price}<span className="text-lg text-gray-600">/mo</span></div>
              <ul className="space-y-3 mb-6">
                {t.subscriptions.bronze.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <FaCheckCircle className="text-revis-green mr-2 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="block bg-gray-200 text-gray-700 text-center py-3 rounded-lg hover:bg-gray-300 transition">
                {t.subscriptions.cta}
              </a>
            </div>

            <div className="bg-revis-green text-white rounded-lg p-8 shadow-xl transform scale-105">
              <h3 className="text-2xl font-bold mb-2">{t.subscriptions.silver.name}</h3>
              <div className="text-4xl font-bold mb-6">{t.subscriptions.silver.price}<span className="text-lg opacity-80">/mo</span></div>
              <ul className="space-y-3 mb-6">
                {t.subscriptions.silver.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <FaCheckCircle className="mr-2 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="block bg-white text-revis-green text-center py-3 rounded-lg hover:bg-gray-100 transition font-semibold">
                {t.subscriptions.cta}
              </a>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-2">{t.subscriptions.gold.name}</h3>
              <div className="text-4xl font-bold text-revis-green mb-6">{t.subscriptions.gold.price}<span className="text-lg text-gray-600">/mo</span></div>
              <ul className="space-y-3 mb-6">
                {t.subscriptions.gold.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <FaCheckCircle className="text-revis-green mr-2 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="block bg-gray-200 text-gray-700 text-center py-3 rounded-lg hover:bg-gray-300 transition">
                {t.subscriptions.cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-revis-green">{t.contact.title}</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <FaMapMarkerAlt className="text-revis-green text-xl mr-4 mt-1" />
                  <div>
                    <div className="font-semibold">{t.contact.address}</div>
                    <div className="text-gray-600">Bulgaria</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <FaPhone className="text-revis-green text-xl mr-4" />
                  <div>
                    <a href="tel:+359888673925" className="hover:text-revis-green">+359 888 673 925</a>
                    <span className="mx-2">|</span>
                    <a href="tel:+359892004013" className="hover:text-revis-green">+359 892 004 013</a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <FaEnvelope className="text-revis-green text-xl mr-4" />
                  <a href="mailto:revisruse@abv.bg" className="hover:text-revis-green">revisruse@abv.bg</a>
                </div>
                
                <div className="flex items-center">
                  <FaFacebook className="text-revis-green text-xl mr-4" />
                  <a href="https://www.facebook.com/revisruse" target="_blank" rel="noopener noreferrer" className="hover:text-revis-green">
                    facebook.com/revisruse
                  </a>
                </div>
              </div>

              <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="font-bold mb-2">{locale === 'bg' ? 'Работно време' : locale === 'de' ? 'Öffnungszeiten' : 'Working Hours'}</h3>
                <div className="text-gray-700">
                  <div>{locale === 'bg' ? 'Понеделник - Петък:' : locale === 'de' ? 'Montag - Freitag:' : 'Monday - Friday:'} 8:00 - 18:00</div>
                  <div>{locale === 'bg' ? 'Събота:' : locale === 'de' ? 'Samstag:' : 'Saturday:'} 9:00 - 14:00</div>
                  <div>{locale === 'bg' ? 'Неделя:' : locale === 'de' ? 'Sonntag:' : 'Sunday:'} {locale === 'bg' ? 'Почивен ден' : locale === 'de' ? 'Geschlossen' : 'Closed'}</div>
                </div>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">{t.contact.name}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-revis-green focus:outline-none"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">{t.contact.email}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-revis-green focus:outline-none"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">{t.contact.phone}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-revis-green focus:outline-none"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">
                    {locale === 'bg' ? 'Тип услуга' : locale === 'de' ? 'Servicetyp' : 'Service Type'}
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-revis-green focus:outline-none"
                  >
                    <option value="rewinding">{t.services.rewinding.title}</option>
                    <option value="repair">{t.services.repair.title}</option>
                    <option value="auto">{t.services.auto.title}</option>
                    <option value="subscription">{t.subscriptions.title}</option>
                  </select>
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">{t.contact.message}</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-revis-green focus:outline-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-revis-green text-white py-3 rounded-lg font-semibold hover:bg-revis-green/90 transition"
                >
                  {t.contact.send}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-revis-green text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">РЕВИС 2015 ЕООД</h3>
              <p className="text-gray-300">{t.footer.description}</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t.nav.services}</h4>
              <ul className="space-y-2 text-gray-300">
                <li>{t.services.rewinding.title}</li>
                <li>{t.services.repair.title}</li>
                <li>{t.services.auto.title}</li>
                <li>{t.services.winding.title}</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t.nav.contact}</h4>
              <div className="space-y-2 text-gray-300">
                <div>{t.contact.address}</div>
                <div>+359 888 673 925</div>
                <div>revisruse@abv.bg</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-gray-300">
            © 2015-2025 Ревис 2015 ЕООД. {t.footer.rights}
          </div>
        </div>
      </footer>
    </>
  )
}
