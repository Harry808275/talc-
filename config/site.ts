/**
 * Site Configuration
 * 
 * This file contains all customizable business information.
 * Update these values to customize the site for your business.
 */

export const siteConfig = {
  // Company Information
  company: {
    name: 'Evertrust',
    shortName: 'Evertrust',
    tagline: 'Your Trusted Partner for Excellence',
    foundedYear: 2024,
    description: 'Providing Quality Solutions',
    industry: 'Business Solutions',
  },

  // Contact Information
  contact: {
    email: 'info@evertrust.store',
    phone: '+1 XXX XXX XXXX',
    address: 'Your Address',
    fullAddress: 'Your Full Address', // Add full address here when available
  },

  // Social Media (add your links when available)
  social: {
    facebook: '',
    linkedin: '',
    twitter: '',
    instagram: '',
  },

  // Website URLs
  url: {
    base: 'https://evertrust.store', // Your domain
    production: 'https://evertrust.store',
  },

  // SEO Defaults
  seo: {
    defaultTitle: 'Evertrust - Premium Talc Products & Industrial Minerals Supplier',
    defaultDescription: 'Evertrust provides high-quality talc products and industrial minerals. Premium talc for cosmetics, paint, ceramic, pharmaceutical, and food industries. Asbestos-free, high purity talc.',
    defaultKeywords: 'talc, talcum powder, industrial talc, cosmetic talc, talc supplier, talc products, talc applications, high purity talc, asbestos-free talc, talc for paint, talc for ceramic, pharmaceutical talc, food grade talc, talc mineral, talc powder, talc manufacturer, evertrust',
    author: 'Evertrust',
    ogImage: '/2a72bdda-481b-4efa-9c8a-15dd2be9453b.png', // Your logo
  },

  // Brand Colors (can be customized)
  colors: {
    primary: '#cf9f3a', // Golden color
    primaryDark: '#b28531',
    secondary: '#f5f5f5',
    accent: '#ffd700',
  },

  // Product Information
  products: {
    main: {
      name: 'Talc',
      description: 'Talc is our planet\'s softest known mineral. All talc are lamellar, chemically inert and water repellent, but there are many types of talc and each ore body has its own features. Their unique properties bring added performance to a wide range of products and processes. In order to provide quality talc products to our customers, we select and recommend the most appropriate quality to meet the client\'s applications. In many cases, tailor-made products are also manufactured to suit customer requirements.',
      features: [
        'High Whiteness & Brightness',
        'High Purity',
        'Free from Asbestos and Heavy Metals',
      ],
    },
    applications: [
      'Cosmetic',
      'Paint',
      'Ceramic',
      'Paper',
      'Pharmaceutical',
      'Food',
      'Plastic',
    ],
  },

  // Statistics (update with your real numbers)
  stats: {
    yearsExperience: 15,
    clientsServed: 1000,
    supportHours: '24/7',
  },

  // Images (update paths if you change image names)
  images: {
    logo: '/2a72bdda-481b-4efa-9c8a-15dd2be9453b.png', // Your Evertrust logo
    heroBackground: '/header-background.png',
    heroVector: '/Vector.png',
    heroProduct: '/header-talc-raw.png',
    productImage: '/pic-about-1.png',
    ctaBackground: '/bg-cta.jpg',
  },

  // Navigation Links
  navigation: {
    main: [
      { name: 'Home', href: '/' },
      { name: 'About Us', href: '/about' },
      { name: 'Products', href: '/products', children: [
        { name: 'Talc', href: '/products' },
        { name: 'Talc Applications', href: '/products/talc-applications' },
      ]},
      { name: 'Production', href: '/production/mines', children: [
        { name: 'Mines', href: '/production/mines' },
        { name: 'Warehouse', href: '/production/warehouse' },
      ]},
      { name: 'Contact Us', href: '/contact' },
    ],
  },
}

