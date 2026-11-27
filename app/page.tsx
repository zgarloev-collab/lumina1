import { AltaiHero } from '@/components/altai/hero'
import { AltaiFeatures } from '@/components/altai/features'
import { AltaiRitual } from '@/components/altai/ritual'
import { AltaiSource } from '@/components/altai/source'
import { AltaiReviewsFaq } from '@/components/altai/reviews-faq'
import { product } from '@/lib/product'
import type { Metadata } from 'next'

const siteUrl = 'https://altaishilajitbio.com'

export const metadata: Metadata = {
  title: 'Pure Shilajit Resin | Lab-Tested US Supplement',
  description:
    'Discover the health benefits of pure, third-party lab-tested Altai Shilajit resin. Rich in fulvic acid and 85+ trace minerals for natural energy, focus, testosterone, and hormone balance.',
  alternates: {
    canonical: '/',
  },
}

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Pure Altai Shilajit Resin — Gold Grade, Sun-Dried',
  description:
    'Organic shilajit supplement in its pure resin form: hand-harvested in the Altai Mountains of Siberia, sun-dried, gold grade, and third-party lab tested (COA) for heavy metals. Rich in fulvic acid, humic acid and 85+ ionic trace minerals for natural energy, focus, testosterone support and hormone balance.',
  image: product.images.map((image) => `${siteUrl}${image.src}`),
  brand: { '@type': 'Brand', name: 'Altai Labs' },
  category: 'Health & Beauty > Health Care > Supplements',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '2400',
    bestRating: '5',
  },
  offers: {
    '@type': 'AggregateOffer',
    url: siteUrl,
    priceCurrency: 'USD',
    lowPrice: Math.min(...product.variants.map((variant) => variant.price)),
    highPrice: Math.max(...product.variants.map((variant) => variant.price)),
    offerCount: product.variants.length,
    offers: product.variants.map((variant) => ({
      '@type': 'Offer',
      name: `Pure Altai Shilajit Resin ${variant.label}`,
      price: variant.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: siteUrl,
    })),
  },
}

export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <AltaiHero />
      <AltaiFeatures />
      <AltaiRitual />
      <AltaiSource />
      <AltaiReviewsFaq />
    </main>
  )
}
