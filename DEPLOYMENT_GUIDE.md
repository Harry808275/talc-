# Deployment Guide

Complete guide to deploy your website to production.

## Pre-Deployment Checklist

Before deploying, make sure you've completed:

- [ ] Updated all business information in `config/site.ts`
- [ ] Replaced all placeholder images with your own
- [ ] Updated contact information (email, phone, address)
- [ ] Configured email sending for contact form
- [ ] Updated domain URLs in `config/site.ts`
- [ ] Tested all pages and links locally
- [ ] Verified SEO metadata
- [ ] Tested contact form submission
- [ ] Checked mobile responsiveness
- [ ] Tested on different browsers

## Deployment Options

### Option 1: Vercel (Recommended - Free & Easy)

**Best for:** Most users, automatic deployments, free tier

#### Steps:

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Add Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add your email configuration:
     ```
     SMTP_HOST=smtp.gmail.com
     SMTP_PORT=587
     SMTP_USER=your-email@gmail.com
     SMTP_PASS=your-app-password
     SMTP_FROM=noreply@yourdomain.com
     ```
   - Or if using Resend:
     ```
     RESEND_API_KEY=re_your_api_key
     ```

4. **Custom Domain (Optional):**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

5. **Done!** Your site is live at `your-project.vercel.app`

**Benefits:**
- ✅ Free tier (perfect for most sites)
- ✅ Automatic deployments on git push
- ✅ Preview deployments for testing
- ✅ Global CDN included
- ✅ SSL certificate included
- ✅ Analytics included

---

### Option 2: Netlify (Free & Easy)

**Best for:** Alternative to Vercel, similar features

#### Steps:

1. **Push to GitHub** (same as Vercel)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

3. **Add Environment Variables:**
   - Go to Site Settings → Environment Variables
   - Add your email configuration (same as Vercel)

4. **Custom Domain:**
   - Go to Site Settings → Domain Management
   - Add your custom domain
   - Follow DNS configuration instructions

**Benefits:**
- ✅ Free tier
- ✅ Automatic deployments
- ✅ Preview deployments
- ✅ Global CDN
- ✅ SSL certificate

---

### Option 3: Self-Hosted (VPS/Server)

**Best for:** Full control, custom server setup

#### Requirements:
- VPS or server (DigitalOcean, AWS, etc.)
- Node.js 18+ installed
- PM2 or similar process manager
- Nginx or Apache for reverse proxy

#### Steps:

1. **Build the site:**
   ```bash
   npm run build
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Use PM2 for production:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "your-site" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx:**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Add SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Environment Variables Setup

### For Vercel/Netlify:

1. Go to your project settings
2. Navigate to Environment Variables
3. Add the following (based on your email service):

**For Nodemailer:**
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@yourdomain.com
```

**For Resend:**
```
RESEND_API_KEY=re_your_api_key_here
```

### For Self-Hosted:

Create a `.env.local` file in your project root:
```bash
cp .env.example .env.local
# Edit .env.local with your actual values
```

---

## Email Service Setup

### Option 1: Gmail SMTP (Free)

1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password:
   - Go to Google Account → Security
   - Enable 2-Step Verification
   - Go to App Passwords
   - Generate password for "Mail"
3. Use in environment variables:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

### Option 2: Resend (Recommended for Vercel)

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to environment variables:
   ```
   RESEND_API_KEY=re_your_api_key
   ```
4. Update `app/api/contact/route.ts` to use Resend

### Option 3: SendGrid

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get your API key
3. Add to environment variables:
   ```
   SENDGRID_API_KEY=SG.your_api_key
   ```

---

## Custom Domain Setup

### For Vercel:

1. Go to Project Settings → Domains
2. Add your domain (e.g., `yourdomain.com`)
3. Update DNS records as instructed:
   - Add A record pointing to Vercel's IP
   - Or add CNAME record pointing to Vercel's domain
4. Wait for DNS propagation (5-30 minutes)
5. SSL certificate is automatically configured

### For Netlify:

1. Go to Site Settings → Domain Management
2. Add your domain
3. Follow DNS configuration instructions
4. SSL certificate is automatically configured

---

## Post-Deployment Checklist

After deployment:

- [ ] Test all pages on live site
- [ ] Test contact form submission
- [ ] Verify email notifications work
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Verify SEO metadata (use Google Search Console)
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Analytics (optional)
- [ ] Test 404 and 500 error pages
- [ ] Check page load speed (use PageSpeed Insights)
- [ ] Verify SSL certificate is active
- [ ] Test all internal links
- [ ] Check social media previews (Open Graph)

---

## Monitoring & Analytics

### Google Analytics (Optional):

1. Create Google Analytics account
2. Get your tracking ID (G-XXXXXXXXXX)
3. Add to `app/layout.tsx`:
   ```tsx
   <Script
     src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GOOGLE_ANALYTICS_ID}`}
     strategy="afterInteractive"
   />
   ```

### Vercel Analytics:

- Automatically included with Vercel
- View in Vercel dashboard → Analytics

---

## Troubleshooting

### Contact Form Not Working:

1. Check environment variables are set correctly
2. Verify email service credentials
3. Check server logs for errors
4. Test email service separately

### Images Not Loading:

1. Verify images are in `/public` folder
2. Check image paths in `config/site.ts`
3. Ensure images are optimized (use Next.js Image component)

### Build Errors:

1. Check Node.js version (need 18+)
2. Run `npm install` to ensure dependencies are installed
3. Check for TypeScript errors: `npm run build`
4. Review build logs in deployment platform

### Slow Performance:

1. Check image optimization
2. Verify code splitting is working
3. Use Vercel/Netlify CDN
4. Check Core Web Vitals in Google Search Console

---

## Support

If you need help:

1. Check `CUSTOMIZATION_GUIDE.md` for customization
2. Review Next.js documentation: https://nextjs.org/docs
3. Check deployment platform documentation
4. Review error logs in deployment dashboard

---

## Quick Reference

**Deploy to Vercel:**
```bash
# 1. Push to GitHub
git push origin main

# 2. Import in Vercel
# 3. Add environment variables
# 4. Deploy!
```

**Deploy to Netlify:**
```bash
# 1. Push to GitHub
git push origin main

# 2. Import in Netlify
# 3. Add environment variables
# 4. Deploy!
```

**Build locally:**
```bash
npm run build
npm start
```

---

**Your site is ready to go live!** 🚀

