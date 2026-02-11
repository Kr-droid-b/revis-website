import { Award, Users, Euro, Truck } from 'lucide-react'

interface WhyUsProps {
  locale: string
  t: any
}

export default function WhyUs({ locale, t }: WhyUsProps) {
  const reasons = [
    {
      icon: Award,
      title: t.why.experience.title,
      description: t.why.experience.desc,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Users,
      title: t.why.team.title,
      description: t.why.team.desc,
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Euro,
      title: t.why.price.title,
      description: t.why.price.desc,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Truck,
      title: t.why.shipping.title,
      description: t.why.shipping.desc,
      color: 'bg-purple-100 text-purple-600'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.why.title}
          </h2>
          <p className="text-xl text-gray-600">
            {t.why.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center"
            >
              <div className={`w-20 h-20 rounded-full ${reason.color} flex items-center justify-center mx-auto mb-4`}>
                <reason.icon size={36} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
