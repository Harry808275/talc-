"use client"

import PageHero from '@/components/PageHero'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import StructuredData from '@/components/StructuredData'
import Breadcrumbs from '@/components/Breadcrumbs'
import { siteConfig } from '@/config/site'
import Image from 'next/image'

export default function Products() {
  const hero = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true })
  const card = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const text = useScrollAnimation('fade', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const image = useScrollAnimation('fadeRight', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })

  return (
    <>
      <StructuredData type="Product" />
      <StructuredData 
        type="WebPage" 
        data={{
          name: `Premium ${siteConfig.products.main.name} Products - ${siteConfig.company.name}`,
          description: `Discover premium ${siteConfig.products.main.name.toLowerCase()} products from ${siteConfig.company.name}. High purity, asbestos-free talc for industrial applications.`,
          url: `${siteConfig.url.base}/products`,
        }}
      />
      <div>
        <div ref={hero.ref} className={hero.className}>
          <PageHero title="Talc" subtitle="Our Premium Product">
            <Breadcrumbs items={[
              { name: 'Home', href: '/' },
              { name: 'Products', href: '/products' },
            ]} />
          </PageHero>
        </div>
      
      <section className="section-padding bg-white">
        <div className="max-w-[1080px] mx-auto px-4">
          <div ref={card.ref} className={`rounded-[50px] overflow-hidden ${card.className}`} style={{ backgroundColor: '#8B4513' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 p-8 lg:p-12">
              {/* Left Column - Text */}
              <div className={`space-y-6 ${text.className}`} ref={text.ref}>
                <div className="text-white">
                  <h3 className="text-2xl font-semibold mb-4">Our Product</h3>
                  <h2 className="text-4xl font-bold">Talc</h2>
                </div>
                
                <div className="text-gray-700 bg-white p-6 rounded-lg">
                  <p className="text-base leading-relaxed mb-4 text-justify">
                    Talc is our planet's softest known mineral. All talc are lamellar, chemically inert and water repellent, 
                    but there are many types of talc and each ore body has its own features. Their unique properties bring 
                    added performance to a wide range of products and processes. In order to provide quality talc products 
                    to our customers, we select and recommend the most appropriate quality to meet the client's applications. 
                    In many cases, tailor-made products are also manufactured to suit customer requirements.
                  </p>
                  <h4 className="text-lg font-semibold mb-4">Unique Feature of our Talc are:</h4>
                  
                  <div className="three-col text-gray-700">
                    <span className="inline-block max-w-[200px] px-5 py-2 text-base align-top">High Whiteness & Brightness</span>
                    <span className="inline-block max-w-[200px] px-5 py-2 text-base align-top">High Purity</span>
                    <span className="inline-block max-w-[200px] px-5 py-2 text-base align-top">Free from Asbestos and Heavy Metals</span>
                  </div>
                </div>
              </div>
              
              {/* Right Column - Image */}
              <div ref={image.ref} className={`flex items-center justify-center ${image.className}`}>
                <Image 
                  src={siteConfig.images.productImage} 
                  alt="Premium High Purity Talc Powder - Industrial Mineral Product for Cosmetics, Paint, Ceramic, Pharmaceutical and Food Industries" 
                  width={623}
                  height={617}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

