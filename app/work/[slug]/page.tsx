import type { Metadata } from 'next'
import { basePath } from '../../../src/basePath'
import Portfolio from '../../../src/main'
import { projects } from '../../../src/content'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.filter(p => p.study).map(p => ({ slug: p.id }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = projects.find(p => p.id === slug)
  const title = (item?.name || 'Case Study') + ' | Darsha Chamika Sudusinghe'
  const description = item
    ? `${item.name} (${item.subtitle}): ${item.bullets[0]}`
    : 'Engineering case study by Darsha Chamika Sudusinghe.'
  const ogImage = `${basePath}/assets/og-card.png`
  return {
    title,
    description,
    alternates: { canonical: `${basePath}/work/${slug}/` },
    openGraph: {
      type: 'article',
      url: `${basePath}/work/${slug}/`,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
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
}

export default async function CaseStudy({ params }: Props) {
  return <Portfolio slug={(await params).slug} />
}
