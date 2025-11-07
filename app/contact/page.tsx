'use client'

import { useState } from 'react'
import PageHero from '@/components/PageHero'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { siteConfig } from '@/config/site'
import StructuredData from '@/components/StructuredData'
import Breadcrumbs from '@/components/Breadcrumbs'

export default function Contact() {
  const hero = useScrollAnimation('slideBottom', { threshold: 0, triggerOnce: true })
  const infoPanel = useScrollAnimation('slide', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const formPanel = useScrollAnimation('fadeRight', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const statRow = useScrollAnimation('zoom', { threshold: 0.05, triggerOnce: true, rootMargin: '0px 0px 100px 0px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch (error) {
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <StructuredData 
        type="WebPage" 
        data={{
          name: `Contact Us - ${siteConfig.company.name}`,
          description: `Contact ${siteConfig.company.name} for premium talc products and industrial minerals. ${siteConfig.stats.yearsExperience}+ years of experience serving ${siteConfig.stats.clientsServed}+ clients worldwide.`,
          url: `${siteConfig.url.base}/contact`,
        }}
      />
      <div>
        <div ref={hero.ref} className={hero.className}>
          <PageHero title="Contact Us">
            <Breadcrumbs items={[
              { name: 'Home', href: '/' },
              { name: 'Contact Us', href: '/contact' },
            ]} />
          </PageHero>
        </div>
      
      <section className="bg-white" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="max-w-[1080px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Creative Info Panel */}
            <div ref={infoPanel.ref} className={`relative overflow-hidden rounded-2xl ${infoPanel.className}`}
                 style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.12)' }}>
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(260deg, ${siteConfig.colors.primary} 0%, ${siteConfig.colors.primaryDark} 100%)`
              }} />
              <div className="relative z-10 p-6 md:p-7 text-white">
                <div className="inline-block bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full mb-3 et_animated fade" style={{ animationDelay: '0.1s' }}>
                  Get In Touch
                </div>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-2 et_animated slide" style={{ animationDelay: '0.15s' }}>
                  We're here to help
                </h2>
                <p className="text-white/90 mb-6 text-sm et_animated fade" style={{ animationDelay: '0.2s' }}>
                  If you don't see an answer to your question, you can send an email or call us. We're here to help and answer any question you might have.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start et_animated slideRight" style={{ animationDelay: '0.25s' }}>
                    <span className="mr-3 text-xl">📧</span>
                    <div>
                      <h3 className="font-semibold text-sm">Email</h3>
                      <p className="opacity-90 text-sm">{siteConfig.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start et_animated slideRight" style={{ animationDelay: '0.3s' }}>
                    <span className="mr-3 text-xl">📞</span>
                    <div>
                      <h3 className="font-semibold text-sm">Phone</h3>
                      <p className="opacity-90 text-sm">{siteConfig.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start et_animated slideRight" style={{ animationDelay: '0.35s' }}>
                    <span className="mr-3 text-xl">📍</span>
                    <div>
                      <h3 className="font-semibold text-sm">Address</h3>
                      <p className="opacity-90 text-sm">{siteConfig.contact.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Glassy Contact Form */}
            <div ref={formPanel.ref} className={`rounded-2xl bg-white/90 backdrop-blur-md border border-gray-200/70 shadow-2xl p-6 md:p-7 ${formPanel.className}`}>
              <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">Send Us a Message</h2>

              {status === 'success' && (
                <div className="bg-green-50 border border-green-300 text-green-700 px-3 py-2 rounded mb-3 text-sm et_animated fade" style={{ animationDelay: '0.05s' }}>
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              {status === 'error' && (
                <div className="bg-red-50 border border-red-300 text-red-700 px-3 py-2 rounded mb-3 text-sm et_animated fade" style={{ animationDelay: '0.05s' }}>
                  There was an error sending your message. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="et_animated slide" style={{ animationDelay: '0.1s' }}>
                  <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-1">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                <div className="et_animated slide" style={{ animationDelay: '0.15s' }}>
                  <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                <div className="et_animated slide" style={{ animationDelay: '0.2s' }}>
                  <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                <div className="et_animated slide" style={{ animationDelay: '0.25s' }}>
                  <label htmlFor="subject" className="block text-xs font-medium text-gray-700 mb-1">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                <div className="et_animated slide" style={{ animationDelay: '0.3s' }}>
                  <label htmlFor="message" className="block text-xs font-medium text-gray-700 mb-1">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-gradient-to-r from-primary to-yellow-500 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-lg hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed et_animated scale"
                  style={{ animationDelay: '0.35s' }}
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Small trust row */}
          <div ref={statRow.ref} className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 ${statRow.className}`}>
            <div className="text-center bg-gray-50 rounded-lg p-5 et_animated fade" style={{ animationDelay: '0.1s' }}>
              <div className="text-2xl font-bold text-primary">{siteConfig.stats.yearsExperience}+ Years</div>
              <div className="text-gray-600">Industry Experience</div>
            </div>
            <div className="text-center bg-gray-50 rounded-lg p-5 et_animated fade" style={{ animationDelay: '0.15s' }}>
              <div className="text-2xl font-bold text-primary">{siteConfig.stats.clientsServed}+</div>
              <div className="text-gray-600">Clients Served</div>
            </div>
            <div className="text-center bg-gray-50 rounded-lg p-5 et_animated fade" style={{ animationDelay: '0.2s' }}>
              <div className="text-2xl font-bold text-primary">{siteConfig.stats.supportHours}</div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

