'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { siteConfig } from '@/config/site'
import Logo from './Logo'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [productionOpen, setProductionOpen] = useState(false)
  const productsRef = useRef<HTMLDivElement>(null)
  const productionRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(event.target as Node)) {
        setProductsOpen(false)
      }
      if (productionRef.current && !productionRef.current.contains(event.target as Node)) {
        setProductionOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <nav 
      className="absolute top-0 left-0 right-0 z-50 bg-transparent"
      aria-label="Main navigation"
      role="navigation"
    >
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Brand - 40% width */}
          <div className="flex items-center w-[40%]">
            <Logo />
          </div>
          
          {/* Desktop Menu - 60% width, right aligned */}
          <div className="hidden md:flex items-center justify-end space-x-6 w-[60%]">
            <Link href="/" className="text-gray-800 hover:text-gray-900 transition-colors text-sm font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-800 hover:text-gray-900 transition-colors text-sm font-medium">
              About Us
            </Link>
            
            {/* Products Dropdown */}
            <div 
              ref={productsRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setProductsOpen(!productsOpen)
                }}
                className="text-gray-800 hover:text-gray-900 transition-colors text-sm font-medium flex items-center py-4"
              >
                Products
                <svg className={`w-3 h-3 ml-1 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              {productsOpen && (
              <div
                className="absolute left-0 top-full w-56 transform transition-all duration-300 ease-out opacity-100 translate-y-0 visible z-50"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
                style={{ marginTop: '0px', paddingTop: '4px' }}
              >
                <div className="bg-white/98 backdrop-blur-lg shadow-2xl border border-gray-200/60 rounded-xl py-2 overflow-hidden">
                  <Link 
                    href="/products" 
                    className="block px-5 py-2.5 text-gray-800 hover:bg-gradient-to-r hover:from-primary/10 hover:to-transparent hover:text-primary text-sm font-medium transition-all duration-200"
                    onClick={() => setProductsOpen(false)}
                  >
                    Talc
                  </Link>
                  <Link 
                    href="/products/talc-applications" 
                    className="block px-5 py-2.5 text-gray-800 hover:bg-gradient-to-r hover:from-primary/10 hover:to-transparent hover:text-primary text-sm font-medium transition-all duration-200"
                    onClick={() => setProductsOpen(false)}
                  >
                    Talc Applications
                  </Link>
                </div>
              </div>
              )}
            </div>
            
            {/* Production Dropdown */}
            <div 
              ref={productionRef}
              className="relative"
              onMouseEnter={() => setProductionOpen(true)}
              onMouseLeave={() => setProductionOpen(false)}
            >
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setProductionOpen(!productionOpen)
                }}
                className="text-gray-800 hover:text-gray-900 transition-colors text-sm font-medium flex items-center py-4"
              >
                Production
                <svg className={`w-3 h-3 ml-1 transition-transform duration-200 ${productionOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              {productionOpen && (
              <div
                className="absolute left-0 top-full w-56 transform transition-all duration-300 ease-out opacity-100 translate-y-0 visible z-50"
                onMouseEnter={() => setProductionOpen(true)}
                onMouseLeave={() => setProductionOpen(false)}
                style={{ marginTop: '0px', paddingTop: '4px' }}
              >
                <div className="bg-white/98 backdrop-blur-lg shadow-2xl border border-gray-200/60 rounded-xl py-2 overflow-hidden">
                  <Link 
                    href="/production/mines" 
                    className="block px-5 py-2.5 text-gray-800 hover:bg-gradient-to-r hover:from-primary/10 hover:to-transparent hover:text-primary text-sm font-medium transition-all duration-200"
                    onClick={() => setProductionOpen(false)}
                  >
                    Mines
                  </Link>
                  <Link 
                    href="/production/warehouse" 
                    className="block px-5 py-2.5 text-gray-800 hover:bg-gradient-to-r hover:from-primary/10 hover:to-transparent hover:text-primary text-sm font-medium transition-all duration-200"
                    onClick={() => setProductionOpen(false)}
                  >
                    Warehouse
                  </Link>
                </div>
              </div>
              )}
            </div>
            
            <Link href="/contact" className="text-gray-800 hover:text-gray-900 transition-colors text-sm font-medium">
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm border-t">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <Link href="/" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              Home
            </Link>
            <Link href="/about" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              About Us
            </Link>
            <Link href="/products" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              Products - Talc
            </Link>
            <Link href="/products/talc-applications" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              Talc Applications
            </Link>
            <Link href="/production/mines" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              Mines
            </Link>
            <Link href="/production/warehouse" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              Warehouse
            </Link>
            <Link href="/contact" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 text-sm">
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

