import '../src/style.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { basePath } from '../src/basePath'
import { profile } from '../src/content'

const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL || 'https://darshachamika.dev').replace(/\/$/, '')

const title = 'Darsha Chamika Sudusinghe | Software Engineering & AI'
const description = 'Explore Darsha’s work in software engineering and AI, from LUMA virtual try-on to multilingual MCP shopping assistants and IEEE leadership at NSBM.'
const ogImage = `${basePath}/assets/og-card.png`

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    type: 'website',
    url: `${basePath}/`,
    siteName: 'Darsha.dev',
    title,
    description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Darsha Chamika Sudusinghe — Software Engineering & AI Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          url: siteOrigin + basePath + '/',
          sameAs: [profile.github, profile.linkedin],
          affiliation: { '@type': 'CollegeOrUniversity', name: profile.university },
          knowsAbout: ['Software engineering', 'Machine learning', 'Computer vision']
        }).replace(/</g, '\\u003c') }} />
        {children}</body>
    </html>
  )
}
