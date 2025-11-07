"use client"

import PageHero from '@/components/PageHero'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Mines() {
  const hero = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true })
  const col1 = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const col2 = useScrollAnimation('slideRight', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const commitment = useScrollAnimation('fade', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })

  return (
    <div>
      <div ref={hero.ref} className={hero.className}>
        <PageHero title="Mines" />
      </div>
      
      <section className="section-padding bg-white">
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div ref={col1.ref} className={`bg-white border border-gray-200 rounded-lg shadow-md p-8 ${col1.className}`}>
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Mining Operations</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our mining operations are strategically located to ensure access to high-quality talc deposits. 
                We employ modern mining techniques and equipment to extract talc ore while maintaining the highest 
                safety and environmental standards.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our experienced team of geologists and mining engineers ensures that we source the best quality 
                raw material for our production processes.
              </p>
            </div>

            <div ref={col2.ref} className={`bg-white border border-gray-200 rounded-lg shadow-md p-8 ${col2.className}`}>
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Quality Control</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Regular testing of ore quality at source</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Environmental compliance and sustainable practices</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Safety-first approach to all mining operations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Continuous monitoring of extraction processes</span>
                </li>
              </ul>
            </div>
          </div>

          <div ref={commitment.ref} className={`bg-gray-50 rounded-lg p-8 ${commitment.className}`}>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Commitment</h2>
            <p className="text-gray-700 leading-relaxed">
              We are committed to responsible mining practices that respect the environment and local communities. 
              Our mining operations are conducted in compliance with all relevant regulations and industry best practices, 
              ensuring sustainable extraction of talc resources for future generations.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

