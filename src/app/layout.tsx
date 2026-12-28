import type { Metadata, Viewport } from 'next'
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.scss'
import FloatingNavbar from '@/components/FloatingNavbar'
import AuroraBackground from '@/components/AuroraBackground'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f5f3ee',
}

export const metadata: Metadata = {
  title: 'Saiyad Amir Hamza | AI Engineer & RAG Systems Architect',
  description: 'Portfolio of Saiyad Amir Hamza — MCA Student at Presidency University Bangalore, building offline-first RAG systems, PyDuo, and AI security tools.',
  keywords: ['Saiyad Amir Hamza', 'AI Engineer', 'RAG Systems', 'Vector Search', 'PyDuo', 'DEEN.AI', 'ScamShield', 'MCA Presidency University'],
  openGraph: {
    title: 'Saiyad Amir Hamza | AI Engineer & RAG Systems Architect',
    description: 'Architecting offline-first RAG systems, vector search engines, and interactive AI experiences.',
    url: 'https://github.com/Hamza-Learner',
    siteName: 'Hamza Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="light" className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body className="antialiased selection:bg-cyan-500 selection:text-black">
        {/* Hidden SVG Optical Lens Filter for True Transparent Liquid Glass Refraction */}
        <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
          <defs>
            <filter id="liquid-lens" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="noise" />
              <feGaussianBlur in="noise" stdDeviation="4" result="smoothNoise" />
              <feDisplacementMap in="SourceGraphic" in2="smoothNoise" scale="14" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
        <FloatingNavbar />
        <AuroraBackground />
        {children}
      </body>
    </html>
  )
}
