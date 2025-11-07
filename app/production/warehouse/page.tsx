"use client"

import PageHero from '@/components/PageHero'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Warehouse() {
  const hero = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true })
  const col1 = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const col2 = useScrollAnimation('slideRight', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const stats = useScrollAnimation('zoom', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const distribution = useScrollAnimation('fade', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })

  return (
    <div>
      <div ref={hero.ref} className={hero.className}>
        <PageHero title="Warehouse" />
      </div>
      
      <section className="section-padding bg-white">
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div ref={col1.ref} className={`bg-white border border-gray-200 rounded-lg shadow-md p-8 ${col1.className}`}>
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Storage Facilities</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our state-of-the-art warehouse facilities are designed to maintain the quality and integrity 
                of our talc products throughout the storage period. We ensure proper handling and storage 
                conditions to preserve product quality.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our warehouses are equipped with modern inventory management systems to ensure timely 
                delivery and accurate order fulfillment.
              </p>
            </div>

            <div ref={col2.ref} className={`bg-white border border-gray-200 rounded-lg shadow-md p-8 ${col2.className}`}>
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Quality Assurance</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Controlled environment for optimal storage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Regular quality inspections of stored products</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Proper labeling and batch tracking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 font-bold">✓</span>
                  <span>Efficient logistics and distribution network</span>
                </li>
              </ul>
            </div>
          </div>

          <div ref={stats.ref} className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 ${stats.className}`}>
            <div className="bg-primary text-white rounded-lg p-6 text-center et_animated scale" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl mb-3">📦</div>
              <h3 className="text-xl font-semibold mb-2">Large Capacity</h3>
              <p>Ample storage space for bulk orders</p>
            </div>
            <div className="bg-secondary text-white rounded-lg p-6 text-center et_animated scale" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl mb-3">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p>Efficient dispatch and delivery system</p>
            </div>
            <div className="bg-primary text-white rounded-lg p-6 text-center et_animated scale" style={{ animationDelay: '0.4s' }}>
              <div className="text-4xl mb-3">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Secure Storage</h3>
              <p>Safe and secure warehouse facilities</p>
            </div>
          </div>

          <div ref={distribution.ref} className={`bg-gray-50 rounded-lg p-8 ${distribution.className}`}>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Distribution Network</h2>
            <p className="text-gray-700 leading-relaxed">
              Our warehouse facilities are strategically located to ensure efficient distribution to our customers 
              both locally and internationally. We maintain a robust logistics network that enables us to deliver 
              products on time, every time.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

