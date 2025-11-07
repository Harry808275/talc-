import Link from 'next/link'
import { siteConfig } from '@/config/site'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="relative section-padding overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${siteConfig.images.heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-[1080px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-8">
          {/* Left Column - Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Logo variant="footer" />
            </div>
            <p className="text-gray-700 mb-2 text-sm font-medium">
              {siteConfig.company.description}
            </p>
            <p className="text-gray-600 text-xs mt-6">
              Copyrights © {new Date().getFullYear()} {siteConfig.company.name}. All Rights Reserved.
            </p>
          </div>
          
          {/* Right Column - Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-800">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/production/warehouse" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium">
                  Warehouse
                </Link>
              </li>
              <li>
                <Link href="/production/mines" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium">
                  Mines
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

