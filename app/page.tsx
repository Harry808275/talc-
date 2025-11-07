'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useEffect } from 'react'
import { siteConfig } from '@/config/site'
import StructuredData from '@/components/StructuredData'
import FAQ from '@/components/FAQ'

export default function Home() {
  // Hero animations trigger immediately (threshold 0 means they're visible on load)
  const heroText = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true, rootMargin: '0px' })
  const heroImage = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true, rootMargin: '0px' })
  const productTitle = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const productDesc = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const productFeatures = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const productImage = useScrollAnimation('fadeRight', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const applicationsTitle = useScrollAnimation('slideLeft', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const applicationsCol1 = useScrollAnimation('zoom', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const applicationsCol2 = useScrollAnimation('zoom', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const applicationsButton = useScrollAnimation('scale', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const ctaSection = useScrollAnimation('fade', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })

  // Animate child elements when parent becomes visible (like Divi waypoint system)
  useEffect(() => {
    const animateChildren = () => {
      const parents = document.querySelectorAll('.et_animated.animated')
      parents.forEach((parent) => {
        const children = parent.querySelectorAll('.et_animated:not(.animated)')
        if (children.length > 0) {
          children.forEach((child, index) => {
            // Use IntersectionObserver for child elements too
            const childObserver = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    setTimeout(() => {
                      entry.target.classList.add('animated')
                    }, index * 80)
                    childObserver.unobserve(entry.target)
                  }
                })
              },
              {
                threshold: 0.1,
                rootMargin: '0px 0px -10% 0px',
              }
            )
            childObserver.observe(child)
          })
        }
      })
    }

    // Run when DOM is ready and on scroll
    const timer = setTimeout(animateChildren, 300)
    window.addEventListener('scroll', animateChildren, { passive: true })
    animateChildren() // Run immediately

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', animateChildren)
    }
  }, [])

  return (
    <>
      <StructuredData type="Product" />
      <StructuredData 
        type="WebPage" 
        data={{
          name: siteConfig.seo.defaultTitle,
          description: siteConfig.seo.defaultDescription,
          url: siteConfig.url.base,
        }}
      />
      <div>
        {/* Hero Section */}
      <section className="relative" style={{ 
        backgroundImage: `url(${siteConfig.images.heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '500px',
        paddingTop: '0px',
        paddingBottom: '0px',
        marginTop: '0px'
      }}>
        {/* Vector/Wavy Line */}
        <div className="absolute inset-0 pointer-events-none z-0" style={{ 
          backgroundImage: `url(${siteConfig.images.heroVector})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.9
        }}>
        </div>
        
        <div className="max-w-[1080px] mx-auto px-4 relative z-10" style={{ paddingTop: '120px' }}>
          {/* Text Section - Centered */}
          <div ref={heroText.ref} className={`text-center mb-8 ${heroText.className}`} style={{ animationDelay: '0.1s' }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 leading-tight">
              {siteConfig.company.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600">
              {siteConfig.company.tagline}
            </p>
          </div>
          
          {/* Mineral Rock Graphic - Centered below text */}
          <div ref={heroImage.ref} className={`flex justify-center items-center ${heroImage.className}`} style={{ animationDelay: '0.3s', marginBottom: '-120px', position: 'relative', zIndex: 10 }}>
            <Image 
              src={siteConfig.images.heroProduct} 
              alt={`Premium ${siteConfig.products.main.name} Mineral - High Purity Industrial Talc Product`} 
              width={496}
              height={557}
              className="w-auto h-auto max-w-full"
              style={{ 
                maxHeight: '557px'
              }}
              priority
            />
          </div>
        </div>
      </section>

      {/* Our Product Section */}
      <section className="section-padding bg-white" style={{ paddingTop: '100px', position: 'relative', zIndex: 5 }}>
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="rounded-2xl overflow-hidden" style={{ backgroundImage: `linear-gradient(260deg, ${siteConfig.colors.primary} 0%, ${siteConfig.colors.primaryDark} 100%)`, boxShadow: '0px 6px 24px rgba(0,0,0,0.15)' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 p-6 lg:p-8">
              {/* Left Column - Text */}
              <div className="space-y-5">
                <div ref={productTitle.ref} className={`text-white ${productTitle.className}`} style={{ animationDelay: '0.1s' }}>
                  <h3 className="text-xl font-semibold mb-3 tracking-wide">Our Product</h3>
                  <h2 className="text-3xl md:text-4xl font-bold leading-tight">{siteConfig.products.main.name}</h2>
                </div>
                
                <div ref={productDesc.ref} className={`text-gray-800 bg-white p-5 md:p-6 rounded-xl border border-yellow-100 ${productDesc.className}`} style={{ animationDelay: '0.2s', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
                  <p className="text-[15px] md:text-[16px] leading-7 md:leading-8 tracking-[0.01em] mb-4 text-justify">
                    {siteConfig.products.main.description}
                  </p>
                  <h4 className="text-base md:text-lg font-semibold mb-3 text-gray-900">Unique Feature of our {siteConfig.products.main.name} are:</h4>
                  
                  <div ref={productFeatures.ref} className={`three-col text-gray-700 ${productFeatures.className}`} style={{ animationDelay: '0.3s' }}>
                    {siteConfig.products.main.features.map((feature, index) => (
                      <span key={feature} className="inline-block max-w-[200px] px-4 py-1.5 text-sm md:text-base align-top et_animated fade" style={{ animationDelay: `${0.4 + index * 0.1}s` }}>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Right Column - Image */}
              <div ref={productImage.ref} className={`flex items-center justify-center ${productImage.className}`} style={{ animationDelay: '0.4s' }}>
                <Image 
                  src={siteConfig.images.productImage} 
                  alt={`High Quality ${siteConfig.products.main.name} Powder - Industrial Mineral Product`} 
                  width={623}
                  height={617}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Applications Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Title Column - 1/2 width (6 columns) */}
            <div ref={applicationsTitle.ref} className={`lg:col-span-6 ${applicationsTitle.className}`}>
              <h3 className="text-2xl font-bold mb-4 text-left">
                Industrial <strong>Applications</strong>
              </h3>
              <p className="text-gray-600 text-left">
                We have stable and strict quality testing and control teams to ensure our products are in top quality.
              </p>
            </div>
            
            {/* Applications Column 1 - 1/6 width (2 columns) */}
            <div ref={applicationsCol1.ref} className={`lg:col-span-2 border border-gray-300 bg-white p-6 rounded-lg text-left ${applicationsCol1.className}`} style={{ animationDelay: '0.2s' }}>
              <div className="text-gray-700 space-y-2">
                {siteConfig.products.applications.slice(0, 4).map((app, index) => (
                  <div key={app} className="et_animated fade" style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
                    {app}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Applications Column 2 - 1/6 width (2 columns) */}
            <div ref={applicationsCol2.ref} className={`lg:col-span-2 border border-gray-300 bg-white p-6 rounded-lg text-left ${applicationsCol2.className}`} style={{ animationDelay: '0.3s' }}>
              <div className="text-gray-700 space-y-2">
                {siteConfig.products.applications.slice(4).map((app, index) => (
                  <div key={app} className="et_animated fade" style={{ animationDelay: `${0.4 + index * 0.1}s` }}>
                    {app}
                  </div>
                ))}
              </div>
            </div>
            
            {/* More Detail Button Column - 1/6 width (2 columns) */}
            <div ref={applicationsButton.ref} className={`lg:col-span-2 flex items-center justify-end ${applicationsButton.className}`} style={{ animationDelay: '0.4s' }}>
              <Link href="/products/talc-applications" className="btn-primary">
                More Detail
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-[1080px] mx-auto px-4">
          <div 
            ref={ctaSection.ref}
            className={`rounded-lg p-8 md:p-12 text-center relative ${ctaSection.className}`}
            style={{
              backgroundImage: `linear-gradient(260deg, ${siteConfig.colors.primary} 0%, ${siteConfig.colors.primaryDark} 100%)`,
              boxShadow: '0px 4px 21px 0px rgba(0, 0, 0, 0.3)'
            }}
          >
            <h5 className={`text-2xl md:text-3xl font-bold mb-4 text-white et_animated fade`} style={{ animationDelay: '0.2s' }}>Get In Touch With Us</h5>
            <p className={`text-lg md:text-xl mb-8 text-white et_animated fade`} style={{ animationDelay: '0.3s' }}>
              If you don't see an answer to your question, you can send an email or call us.
            </p>
            <Link 
              href="/contact" 
              className={`bg-white text-gray-800 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors inline-block et_animated scale`}
              style={{ animationDelay: '0.4s' }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />
    </div>
    </>
  )
}
