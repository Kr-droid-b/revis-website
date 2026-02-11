import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Pricing from '@/components/Pricing'
import Maintenance from '@/components/Maintenance'
import WhyUs from '@/components/WhyUs'
import Contact from '@/components/Contact'
import { getTranslations } from '@/lib/i18n'

export default async function HomePage({ params }: { params: { locale: string } }) {
  const { locale } = params
  const t = await getTranslations(locale)

  return (
    <>
      <Header locale={locale} t={t} />
      <main>
        <Hero locale={locale} t={t} />
        <Services locale={locale} t={t} />
        <Pricing locale={locale} t={t} />
        <Maintenance locale={locale} t={t} />
        <WhyUs locale={locale} t={t} />
        <Contact locale={locale} t={t} />
      </main>
      <Footer locale={locale} t={t} />
    </>
  )
}

export async function generateStaticParams() {
  return [
    { locale: 'bg' },
    { locale: 'en' },
    { locale: 'de' }
  ]
}
