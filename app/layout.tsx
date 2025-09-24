import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'Jalal-abad International University (JIU) - Official Website',
  description: 'Jalal-abad International University offers world-class education in medicine, engineering, business, and social sciences. Join thousands of international students in our affordable, globally recognized programs.',
  keywords: 'Jalal-abad International University, JIU, MBBS, medical education, Kyrgyzstan, international university, affordable education',
  authors: [{ name: 'Jalal-abad International University' }],
  openGraph: {
    title: 'Jalal-abad International University (JIU)',
    description: 'World-class education in medicine, engineering, business, and social sciences in Kyrgyzstan.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className="min-h-screen bg-gray-50">
        <Header />
        <main>{children}</main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}