# Website Customization Guide

This guide will help you customize the website for your business. All customizable content is stored in the `config/site.ts` file.

## Quick Start

1. Open `config/site.ts` in your code editor
2. Update the values in the configuration object
3. Save the file
4. The changes will be reflected across the entire website

## Configuration Sections

### 1. Company Information

Update your company details:

```typescript
company: {
  name: 'Your Company Name',           // Full company name
  shortName: 'Your Company',           // Short name for logo alt text
  tagline: 'Your Tagline Here',        // Hero section tagline
  foundedYear: 2024,                    // Year company was founded
  description: 'Your Description',     // Footer description
  industry: 'Your Industry',            // Industry type
}
```

**Where it appears:**
- Hero section (homepage)
- Footer
- Page titles
- Meta descriptions

---

### 2. Contact Information

Update your contact details:

```typescript
contact: {
  email: 'info@yourcompany.com',        // Contact email
  phone: '+1 (555) 123-4567',          // Contact phone
  address: 'Your Address',              // Short address
  fullAddress: 'Full Address Here',     // Full address (when available)
}
```

**Where it appears:**
- Contact page
- Footer (optional - add if needed)

---

### 3. Social Media Links

Add your social media profiles:

```typescript
social: {
  facebook: 'https://facebook.com/yourpage',
  linkedin: 'https://linkedin.com/company/yourcompany',
  twitter: 'https://twitter.com/yourhandle',
  instagram: 'https://instagram.com/yourhandle',
}
```

**Note:** Social links are configured but not yet displayed. Add them to the footer if needed.

---

### 4. Website URLs

Update your domain:

```typescript
url: {
  base: 'https://yourdomain.com',       // Your production domain
  production: 'https://yourdomain.com',  // Production URL
}
```

**Where it appears:**
- SEO metadata
- Sitemap
- Open Graph tags

---

### 5. SEO Settings

Optimize your SEO:

```typescript
seo: {
  defaultTitle: 'Your SEO Title',
  defaultDescription: 'Your SEO description (150-160 characters)',
  defaultKeywords: 'keyword1, keyword2, keyword3',
  author: 'Your Company Name',
  ogImage: '/your-og-image.png',        // Social media preview image
}
```

**Where it appears:**
- Page titles
- Meta descriptions
- Open Graph tags (Facebook, LinkedIn)
- Twitter cards

---

### 6. Brand Colors

Customize your brand colors:

```typescript
colors: {
  primary: '#cf9f3a',                   // Main brand color (golden)
  primaryDark: '#b28531',               // Darker shade
  secondary: '#f5f5f5',                 // Secondary color
  accent: '#ffd700',                    // Accent color
}
```

**Where it appears:**
- CTA sections
- Buttons
- Product section backgrounds
- Contact form panels

---

### 7. Product Information

Update your product details:

```typescript
products: {
  main: {
    name: 'Your Product Name',
    description: 'Your product description...',
    features: [
      'Feature 1',
      'Feature 2',
      'Feature 3',
    ],
  },
  applications: [
    'Application 1',
    'Application 2',
    'Application 3',
    // Add more as needed
  ],
}
```

**Where it appears:**
- Homepage product section
- Products page
- Applications section

---

### 8. Statistics

Update your business statistics:

```typescript
stats: {
  yearsExperience: 15,                   // Years in business
  clientsServed: 1000,                  // Number of clients
  supportHours: '24/7',                 // Support availability
}
```

**Where it appears:**
- Contact page statistics section

---

### 9. Logo (Text-Based)

The website uses a **text-based logo** with premium typography. The logo automatically displays your company name from the configuration:

```typescript
company: {
  name: 'Your Company Name',           // This is used for the logo
  shortName: 'Your Company',           // Short name for alt text
}
```

**Logo Customization:**
- The logo is styled with premium typography, gradient effects, and elegant letter spacing
- Logo component is located in `components/Logo.tsx`
- You can customize the logo styling by editing the Logo component
- The logo automatically adapts to different sizes (navbar, footer, etc.)

### 10. Images

Update image paths (place images in `/public` folder):

```typescript
images: {
  heroBackground: '/header-background.png',
  heroVector: '/Vector.png',
  heroProduct: '/header-product.png',
  productImage: '/product-image.png',
  ctaBackground: '/bg-cta.jpg',
}
```

**Image Requirements:**
- Hero images: High resolution (1920x1080 or larger)
- Product images: Square or 4:3 ratio recommended

---

## Advanced Customization

### Adding New Pages

1. Create a new file in `app/` directory (e.g., `app/services/page.tsx`)
2. Add the route to `config/site.ts` navigation section
3. Update `app/sitemap.ts` to include the new page

### Changing Page-Specific Content

For page-specific content, edit the individual page files:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- `app/products/page.tsx` - Products page
- `app/contact/page.tsx` - Contact page

### Customizing Styles

Global styles are in `app/globals.css`. Brand colors are defined in `config/site.ts` and used throughout the site.

---

## Setting Up Contact Form Email

The contact form is currently set up to log submissions. To enable email sending:

1. **Option 1: Use Nodemailer** (recommended for self-hosted)
   - Install: `npm install nodemailer @types/nodemailer`
   - Configure SMTP settings in `.env.local`
   - Uncomment the email code in `app/api/contact/route.ts`

2. **Option 2: Use Resend** (recommended for Vercel)
   - Install: `npm install resend`
   - Get API key from resend.com
   - Add to `.env.local`: `RESEND_API_KEY=your_key`
   - Update `app/api/contact/route.ts` to use Resend

3. **Option 3: Use a Third-Party Service**
   - Formspree, FormSubmit, or similar
   - Update the form action in `app/contact/page.tsx`

---

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Email Configuration (if using Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@yourdomain.com

# Or Resend (if using Resend)
RESEND_API_KEY=re_your_api_key

# Database (if saving submissions)
DATABASE_URL=your-database-url
```

**Important:** Never commit `.env.local` to version control!

---

## Deployment Checklist

Before going live:

- [ ] Update all company information in `config/site.ts` (logo text updates automatically)
- [ ] Customize logo styling in `components/Logo.tsx` if needed
- [ ] Replace all placeholder images with your own
- [ ] Update contact information
- [ ] Configure email sending for contact form
- [ ] Update domain URLs in `config/site.ts`
- [ ] Test all pages and links
- [ ] Verify SEO metadata
- [ ] Test contact form submission
- [ ] Check mobile responsiveness
- [ ] Test on different browsers

---

## Need Help?

If you need help customizing the website:

1. Check this guide first
2. Review the code comments in `config/site.ts`
3. Look at existing pages for examples
4. Check Next.js documentation: https://nextjs.org/docs

---

## File Structure

```
├── config/
│   └── site.ts              ← MAIN CONFIGURATION FILE (edit this!)
├── app/
│   ├── page.tsx             ← Homepage
│   ├── about/
│   ├── products/
│   ├── contact/
│   └── api/
│       └── contact/         ← Contact form API
├── components/
│   ├── Logo.tsx             ← Text-based logo component (premium typography)
│   ├── Navbar.tsx
│   └── Footer.tsx
└── public/                   ← Place your images here
```

---

## Quick Reference

**Most Common Changes:**
1. Company name → `config/site.ts` → `company.name` (also updates logo text)
2. Contact email → `config/site.ts` → `contact.email`
3. Logo styling → `components/Logo.tsx` (text-based logo with premium typography)
4. Colors → `config/site.ts` → `colors`
5. Product info → `config/site.ts` → `products`

**Remember:** After making changes, restart your development server (`npm run dev`) to see updates!

