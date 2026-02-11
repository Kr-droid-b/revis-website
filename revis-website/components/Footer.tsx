import Link from 'next/link'
import { Facebook, Mail, Phone, MapPin } from 'lucide-react'

interface FooterProps {
  locale: string
  t: any
}

export default function Footer({ locale, t }: FooterProps) {
  return (
    <footer className="bg-revis-darkgreen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t.footer.company}</h3>
            <p className="text-gray-300 mb-4">
              {t.footer.aboutText}
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/revisruse"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}#services`} className="text-gray-300 hover:text-white transition-colors">
                  {t.footer.services}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#about`} className="text-gray-300 hover:text-white transition-colors">
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#contact`} className="text-gray-300 hover:text-white transition-colors">
                  {t.footer.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t.contact.title}</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>{t.contact.addressText}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="flex-shrink-0" />
                <span>+359 88 867 3925</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={20} className="flex-shrink-0" />
                <span>revis@abv.bg</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Ревис 2015 ЕООД. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
