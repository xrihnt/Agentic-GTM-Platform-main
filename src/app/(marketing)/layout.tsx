import type { Metadata } from 'next'
import '../globals.css'
import './marketing.css'
import { getSiteUrl } from '../../lib/site-url'

const siteUrl = getSiteUrl()
const title = 'Intent Watch | Public-web buying signals for B2B SaaS'
const description =
  'Monitor public pricing, hiring, security and product pages for B2B SaaS buying signals. Verify every change against its source and turn timely evidence into outreach.'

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
