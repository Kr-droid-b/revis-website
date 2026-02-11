/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  i18n: {
    locales: ['bg', 'en', 'de'],
    defaultLocale: 'bg',
  },
}

module.exports = nextConfig
