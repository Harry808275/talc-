"use client"

import PageHero from '@/components/PageHero'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function TalcApplications() {
  const hero = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true })
  const titleCol = useScrollAnimation('slideLeft', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const col1 = useScrollAnimation('zoom', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const col2 = useScrollAnimation('zoom', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const applications = [
    {
      name: 'Cosmetic',
      description: 'Used in powders, foundations, and other cosmetic products for its smooth texture and moisture absorption properties.'
    },
    {
      name: 'Paint',
      description: 'Acts as a filler and extender in paint formulations, improving coverage and durability.'
    },
    {
      name: 'Ceramic',
      description: 'Enhances the properties of ceramic products, improving strength and thermal resistance.'
    },
    {
      name: 'Paper',
      description: 'Used as a filler and coating pigment to improve paper smoothness, brightness, and print quality.'
    },
    {
      name: 'Pharmaceutical',
      description: 'Serves as an excipient in pharmaceutical tablets and capsules, ensuring proper drug delivery.'
    },
    {
      name: 'Food',
      description: 'Used as an anti-caking agent and processing aid in various food products.'
    },
    {
      name: 'Plastic',
      description: 'Acts as a reinforcing filler in plastic products, improving mechanical properties and reducing costs.'
    }
  ]

  return (
    <div>
      <div ref={hero.ref} className={hero.className}>
        <PageHero title="Talc Applications" />
      </div>
      
      <section className="section-padding bg-gray-50">
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            {/* Title Column - 1/2 width (6 columns) */}
            <div ref={titleCol.ref} className={`lg:col-span-6 ${titleCol.className}`}>
              <h3 className="text-2xl font-bold mb-4 text-left">
                Industrial <strong>Applications</strong>
              </h3>
              <p className="text-gray-600 text-left">
                We have stable and strict quality testing and control teams to ensure our products are in top quality.
              </p>
            </div>
            
            {/* Applications Column 1 - 1/6 width (2 columns) */}
            <div ref={col1.ref} className={`lg:col-span-2 border border-gray-300 bg-white p-6 rounded-lg text-left ${col1.className}`}>
              <div className="text-gray-700 space-y-2">
                <div>Cosmetic</div>
                <div>Paint</div>
                <div>Ceramic</div>
                <div>Paper</div>
              </div>
            </div>
            
            {/* Applications Column 2 - 1/6 width (2 columns) */}
            <div ref={col2.ref} className={`lg:col-span-2 border border-gray-300 bg-white p-6 rounded-lg text-left ${col2.className}`}>
              <div className="text-gray-700 space-y-2">
                <div>Pharmaceutical</div>
                <div>Food</div>
                <div>Plastic</div>
              </div>
            </div>
          </div>

          {/* Detailed Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, idx) => (
              <div 
                key={app.name}
                className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow et_animated slide`}
                style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
              >
                <h3 className="text-xl font-semibold mb-3 text-primary">{app.name}</h3>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-lg p-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary">Quality Assurance</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our talc products undergo rigorous quality testing to ensure they meet the highest standards 
              for each specific application. We maintain strict quality control throughout the entire production 
              process, from mining to final packaging.
            </p>
            <p className="text-gray-700 leading-relaxed">
              All our products are certified free from asbestos and heavy metals, making them safe for use 
              in various industries including food and pharmaceutical applications.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

