import type { Metadata } from 'next'
import '../globals.css'
import './marketing.css'
import { getSiteUrl } from '../../lib/site-url'

const siteUrl = getSiteUrl()
const title = 'B2B SaaS Buying Signals & Intent Data | Intent Watch'
const description =
  'Find B2B SaaS buying signals in public pricing, hiring, security and product pages. Verify each change against its source before prioritizing outreach.'

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: '/' } } : {}),
  title,
  description,
  applicationName: 'Intent Watch',
  creator: 'Intent Watch',
  publisher: 'Intent Watch',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Intent Watch',
    title,
    description,
    ...(siteUrl ? { url: siteUrl.href } : {}),
  },
  twitter: {
    card: 'summary',
    title,
    description,
  },
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
