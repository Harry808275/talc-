# Professional Business Website

A modern, professional Next.js website template with full customization support.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Customize your business information:**
   - Open `config/site.ts`
   - Update all company information, contact details, colors, etc.
   - See `CUSTOMIZATION_GUIDE.md` for detailed instructions

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your email configuration
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## ✨ Features

- ✅ **Fully Customizable** - All business information in one config file
- ✅ **SEO Optimized** - Complete metadata, sitemap, and robots.txt
- ✅ **Professional Animations** - Smooth scroll-triggered animations
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Contact Form** - Ready for email integration
- ✅ **Error Pages** - Custom 404 and 500 pages
- ✅ **Image Optimization** - Next.js Image component for performance
- ✅ **TypeScript** - Full type safety
- ✅ **Production Ready** - Ready to deploy

## 📚 Documentation

- **[CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md)** - Complete customization instructions
- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Step-by-step deployment guide
- **[PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)** - Pre-launch checklist
- **[IMPROVEMENTS_COMPARISON.md](./IMPROVEMENTS_COMPARISON.md)** - Comparison with original site

## 🎯 Customization

**All customization is done in one file:** `config/site.ts`

### Quick Customization Checklist

- [ ] Update company name and tagline
- [ ] Update contact information (email, phone, address)
- [ ] Replace logo and images
- [ ] Update product information
- [ ] Customize brand colors (if needed)
- [ ] Update website URL
- [ ] Configure email sending for contact form

## 📄 Pages

- **Home** (`/`) - Hero, products, applications, CTA
- **About** (`/about`) - Company story, mission, vision
- **Products** (`/products`) - Product details
- **Talc Applications** (`/products/talc-applications`) - Application information
- **Mines** (`/production/mines`) - Mining operations
- **Warehouse** (`/production/warehouse`) - Warehouse facilities
- **Contact** (`/contact`) - Contact form and information

## 📧 Contact Form Setup

The contact form is ready but needs email configuration. See `CUSTOMIZATION_GUIDE.md` for setup instructions.

**Options:**
1. **Nodemailer** (self-hosted) - Use Gmail SMTP or custom SMTP
2. **Resend** (recommended for Vercel) - Modern email API
3. **Third-party services** (Formspree, FormSubmit, etc.)

## 🚀 Deployment

### Vercel (Recommended - Free)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables (if using email)
4. Deploy!

See **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** for detailed instructions.

### Other Platforms

- **Netlify** - Works out of the box
- **AWS Amplify** - Configure build settings
- **Self-hosted** - Standard Next.js deployment

## 🔧 Environment Variables

Create `.env.local` file (copy from `.env.example`):

```env
# For Nodemailer
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@yourdomain.com

# Or for Resend
RESEND_API_KEY=re_your_api_key
```

## 📁 Project Structure

```
├── config/
│   └── site.ts              ← MAIN CONFIG FILE (customize here!)
├── app/
│   ├── page.tsx             ← Homepage
│   ├── about/
│   ├── products/
│   ├── contact/
│   ├── production/
│   ├── layout.tsx           ← Root layout with SEO
│   ├── sitemap.ts           ← Auto-generated sitemap
│   ├── robots.ts            ← Robots.txt
│   ├── not-found.tsx        ← 404 page
│   └── error.tsx            ← 500 page
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── PageHero.tsx
├── hooks/
│   └── useScrollAnimation.ts
├── public/                  ← Place your images here
├── .env.example            ← Environment variables template
├── .gitignore              ← Git ignore file
└── next.config.js          ← Next.js configuration
```

## 🛠️ Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React** - UI library

## ✅ Pre-Launch Checklist

Before going live, check **[PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)**:

- [ ] Update all company information
- [ ] Replace all placeholder images
- [ ] Configure email sending
- [ ] Test all pages and links
- [ ] Verify mobile responsiveness
- [ ] Check SEO metadata
- [ ] Test contact form
- [ ] Set up custom domain
- [ ] Configure SSL certificate

## 📖 Need Help?

1. Check `CUSTOMIZATION_GUIDE.md` for customization
2. Check `DEPLOYMENT_GUIDE.md` for deployment
3. Check `PRODUCTION_CHECKLIST.md` before going live
4. Review Next.js documentation: https://nextjs.org/docs

## 📝 License

This template is ready for your business use. Customize and deploy!

---

**Ready to go live?** Check the **[PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)** and **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**!
