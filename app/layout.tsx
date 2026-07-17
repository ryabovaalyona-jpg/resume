import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Алена Морозова — менеджер проектов и операционный продюсер',
  description:
    'Проекты, операционка, продукт, контент и AI-инструменты. Опыт в рекламных агентствах, собственном бренде украшений и AI-проектах.',
  generator: 'v0.app',
  openGraph: {
    title: 'Алена Морозова — менеджер проектов и операционный продюсер',
    description:
      'Проекты, операционка, продукт, контент и AI-инструменты. Опыт в рекламных агентствах, собственном бренде украшений и AI-проектах.',
    type: 'website',
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f0e8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${cormorant.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
