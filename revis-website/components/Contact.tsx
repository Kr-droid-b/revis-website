import { MapPin, Phone, Mail, Clock } from 'lucide-react'

interface ContactProps {
  locale: string
  t: any
}

export default function Contact({ locale, t }: ContactProps) {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.contact.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-revis-green text-white p-3 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{t.contact.address}</h3>
                <p className="text-gray-600">{t.contact.addressText}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-revis-green text-white p-3 rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{t.contact.phone}</h3>
                <p className="text-gray-600">+359 88 867 3925</p>
                <p className="text-gray-600">+359 89 200 4013</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-revis-green text-white p-3 rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{t.contact.email}</h3>
                <p className="text-gray-600">revis@abv.bg</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-revis-green text-white p-3 rounded-lg">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{t.contact.hours}</h3>
                <p className="text-gray-600">{t.contact.hoursText}</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-gray-200 rounded-lg overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2899.8614!2d25.9547!3d43.8474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDUwJzUwLjYiTiAyNcKwNTcnMTcuMCJF!5e0!3m2!1sen!2sbg!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
