import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Ревис 2015 | Професионален Сервиз на Електродвигатели',
  description: 'Утвърдена компания с над 9 години опит в сервизното обслужване, ремонт и пренавиване на електрически машини. Обслужваме клиенти от цяла Европа.',
  keywords: 'електродвигатели, ремонт, пренавиване, Русе, България, Europa, electric motors, rewinding, repair',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bg">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
