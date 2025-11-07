import { siteConfig } from '@/config/site'

interface StructuredDataProps {
  type: 'Organization' | 'Product' | 'FAQ' | 'BreadcrumbList' | 'WebSite' | 'WebPage'
  data?: any
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseUrl = siteConfig.url.base

    switch (type) {
      case 'Organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteConfig.company.name,
          url: baseUrl,
          logo: `${baseUrl}${siteConfig.seo.ogImage}`,
          description: siteConfig.company.description,
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: siteConfig.contact.phone,
            contactType: 'Customer Service',
            email: siteConfig.contact.email,
            areaServed: 'Worldwide',
            availableLanguage: 'English',
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: siteConfig.contact.address,
            addressCountry: 'US',
          },
          sameAs: [
            siteConfig.social.facebook,
            siteConfig.social.linkedin,
            siteConfig.social.twitter,
            siteConfig.social.instagram,
          ].filter(Boolean),
          foundingDate: siteConfig.company.foundedYear.toString(),
          industry: siteConfig.company.industry,
        }

      case 'Product':
        return {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: siteConfig.products.main.name,
          description: siteConfig.products.main.description,
          brand: {
            '@type': 'Brand',
            name: siteConfig.company.name,
          },
          category: 'Industrial Minerals',
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
            url: `${baseUrl}/products`,
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            reviewCount: siteConfig.stats.clientsServed.toString(),
          },
        }

      case 'FAQ':
        return {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: data?.questions || [
            {
              '@type': 'Question',
              name: 'What is talc?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Talc is our planet\'s softest known mineral. It is lamellar, chemically inert and water repellent. Talc has unique properties that bring added performance to a wide range of products and processes.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is talc safe?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, our talc products are rigorously tested and are free from asbestos and heavy metals. We ensure the highest standards of quality and purity in all our products.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is talc used for?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Talc is used in various industrial applications including cosmetics, paint, ceramic, paper, pharmaceutical, food, and plastic industries.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does talc cause cancer?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our talc products are asbestos-free and meet the highest safety standards. We provide quality talc products that are safe for use in various applications.',
              },
            },
            {
              '@type': 'Question',
              name: 'What are the features of your talc?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our talc products feature high whiteness & brightness, high purity, and are free from asbestos and heavy metals.',
              },
            },
          ],
        }

      case 'BreadcrumbList':
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: data?.items || [],
        }

      case 'WebSite':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteConfig.company.name,
          url: baseUrl,
          description: siteConfig.seo.defaultDescription,
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${baseUrl}/search?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        }

      case 'WebPage':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: data?.name || siteConfig.seo.defaultTitle,
          description: data?.description || siteConfig.seo.defaultDescription,
          url: data?.url || baseUrl,
          inLanguage: 'en-US',
          isPartOf: {
            '@type': 'WebSite',
            name: siteConfig.company.name,
            url: baseUrl,
          },
        }

      default:
        return null
    }
  }

  const structuredData = getStructuredData()

  if (!structuredData) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

