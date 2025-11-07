import { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Contact Us - ${siteConfig.company.name}`,
  description: `Contact ${siteConfig.company.name} for premium talc products and industrial minerals. ${siteConfig.stats.yearsExperience}+ years of experience serving ${siteConfig.stats.clientsServed}+ clients worldwide.`,
  keywords: `contact ${siteConfig.company.name}, talc supplier contact, industrial minerals contact, ${siteConfig.seo.defaultKeywords}`,
  openGraph: {
    title: `Contact Us - ${siteConfig.company.name}`,
    description: `Contact ${siteConfig.company.name} for premium talc products and industrial minerals. ${siteConfig.stats.yearsExperience}+ years of experience serving ${siteConfig.stats.clientsServed}+ clients worldwide.`,
    url: `${siteConfig.url.base}/contact`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact Us - ${siteConfig.company.name}`,
    description: `Contact ${siteConfig.company.name} for premium talc products and industrial minerals.`,
  },
}

