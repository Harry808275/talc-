'use client'

import PageHero from '@/components/PageHero'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { siteConfig } from '@/config/site'
import StructuredData from '@/components/StructuredData'
import Breadcrumbs from '@/components/Breadcrumbs'
import Image from 'next/image'

export default function About() {
  const hero = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true })
  const image = useScrollAnimation('fadeRight', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const content = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })

  return (
    <>
      <StructuredData 
        type="WebPage" 
        data={{
          name: `About Us - ${siteConfig.company.name}`,
          description: `Learn about ${siteConfig.company.name}, a trusted supplier of premium talc products and industrial minerals. ${siteConfig.stats.yearsExperience}+ years of experience.`,
          url: `${siteConfig.url.base}/about`,
        }}
      />
      <div>
        <div ref={hero.ref} className={hero.className}>
          <PageHero title="About Us">
            <Breadcrumbs items={[
              { name: 'Home', href: '/' },
              { name: 'About Us', href: '/about' },
            ]} />
          </PageHero>
        </div>
      
      <section className="section-padding bg-white">
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div ref={image.ref} className={image.className}>
              <Image 
                src={siteConfig.images.productImage} 
                alt={`${siteConfig.company.name} - Leading Talc Supplier and Industrial Minerals Company`} 
                width={800}
                height={600}
                className="w-full h-auto rounded-lg"
              />
            </div>

            <div ref={content.ref} className={`space-y-6 ${content.className}`}>
              <div>
                <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Story</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {siteConfig.company.name} has been {siteConfig.company.tagline.toLowerCase()}. 
                  We are dedicated to providing high-quality products to meet the diverse needs of 
                  various industries worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our company specializes in the extraction, processing, and distribution of premium products, 
                  ensuring that each product meets the highest standards of quality and purity. We take pride 
                  in our rigorous quality control processes and our commitment to customer satisfaction.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
                <p className="text-gray-700 leading-relaxed">
                  To be a leading provider of high-quality products while maintaining the highest 
                  standards of excellence, innovation, and customer service. We strive to build long-term 
                  partnerships with our clients by delivering products that exceed their expectations.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Vision</h2>
                <p className="text-gray-700 leading-relaxed">
                  To become a globally recognized leader in our industry, known for innovation, 
                  quality, and exceptional customer service. We envision a future where our products 
                  contribute to sustainable development and improved quality of life worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
