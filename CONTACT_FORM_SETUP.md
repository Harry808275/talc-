# Contact Form Setup Guide

This guide shows you how to receive email notifications when someone fills out your contact form.

## 📧 Current Status

**Right now:** Form submissions are only logged to the console (you can't see them easily)

**After setup:** You'll receive an email every time someone submits the form!

---

## 🚀 Quick Setup (Choose One Option)

### Option 1: Resend (Recommended - Easiest & Free)

**Best for:** Most users, especially if deploying to Vercel

#### Steps:

1. **Sign up for Resend (Free):**
   - Go to [resend.com](https://resend.com)
   - Sign up with your email (free tier: 3,000 emails/month)
   - Verify your email

2. **Get your API key:**
   - Go to API Keys in Resend dashboard
   - Click "Create API Key"
   - Copy the key (starts with `re_`)

3. **Add to your project:**
   - Create `.env.local` file in project root:
     ```env
     RESEND_API_KEY=re_your_api_key_here
     RESEND_FROM=Contact Form <noreply@yourdomain.com>
     ```
   - Replace `re_your_api_key_here` with your actual key
   - Replace `noreply@yourdomain.com` with your domain email

4. **Install Resend package:**
   ```bash
   npm install resend
   ```

5. **Update your contact email in `config/site.ts`:**
   ```typescript
   contact: {
     email: 'your-email@yourdomain.com', // This is where emails will be sent
     // ...
   }
   ```

6. **Test it:**
   - Run `npm run dev`
   - Fill out the contact form
   - Check your email inbox!

**For Production (Vercel):**
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Add `RESEND_API_KEY` with your key
- Add `RESEND_FROM` with your email
- Redeploy

---

### Option 2: Gmail SMTP (Free - Works Everywhere)

**Best for:** If you want to use your Gmail account

#### Steps:

1. **Enable 2-Factor Authentication:**
   - Go to your Google Account → Security
   - Enable 2-Step Verification

2. **Generate App Password:**
   - Go to Google Account → Security
   - Click "App Passwords"
   - Select "Mail" and "Other (Custom name)"
   - Enter "Website Contact Form"
   - Copy the generated password (16 characters)

3. **Create `.env.local` file:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   SMTP_FROM=your-email@gmail.com
   ```

4. **Install Nodemailer:**
   ```bash
   npm install nodemailer @types/nodemailer
   ```

5. **Update your contact email in `config/site.ts`:**
   ```typescript
   contact: {
     email: 'your-email@gmail.com', // This is where emails will be sent
     // ...
   }
   ```

6. **Test it:**
   - Run `npm run dev`
   - Fill out the contact form
   - Check your Gmail inbox!

---

## 📍 Where to See Form Submissions

### During Development (Local):

1. **Console Logs:**
   - Open terminal where you ran `npm run dev`
   - Look for "Contact form submission:" messages
   - You'll see all form data logged there

2. **Email (After Setup):**
   - Check your email inbox
   - You'll receive an email for each submission

### In Production (Live Site):

1. **Email Notifications:**
   - Check your email inbox (the email in `config/site.ts`)
   - You'll receive an email for each submission

2. **Server Logs (Vercel):**
   - Go to Vercel Dashboard → Your Project → Logs
   - You can see form submissions in the logs

---

## ✅ Testing Your Setup

1. **Start your dev server:**
   ```bash
   npm run dev
   ```

2. **Fill out the contact form:**
   - Go to `http://localhost:3000/contact`
   - Fill out all fields
   - Click "Send Message"

3. **Check for email:**
   - Check your email inbox
   - You should receive an email within seconds
   - The email will contain all form details

4. **If no email:**
   - Check your `.env.local` file is correct
   - Check terminal for error messages
   - Verify your email service credentials

---

## 🔧 Troubleshooting

### "No email service configured" warning:

**Problem:** You haven't set up email yet

**Solution:** Follow Option 1 or Option 2 above

---

### Email not sending:

**Check:**
1. ✅ `.env.local` file exists in project root
2. ✅ Environment variables are correct
3. ✅ Email service credentials are valid
4. ✅ Contact email in `config/site.ts` is correct

**For Resend:**
- Verify API key is correct
- Check Resend dashboard for errors
- Make sure you verified your email in Resend

**For Gmail:**
- Verify App Password is correct (16 characters)
- Make sure 2FA is enabled
- Check Gmail account isn't locked

---

### "Module not found" error:

**Problem:** Email package not installed

**Solution:**
```bash
# For Resend
npm install resend

# For Nodemailer
npm install nodemailer @types/nodemailer
```

---

### Works locally but not in production:

**Problem:** Environment variables not set in production

**Solution:**
- **Vercel:** Go to Project Settings → Environment Variables
- **Netlify:** Go to Site Settings → Environment Variables
- Add all your `.env.local` variables there

---

## 📝 Email Template

The email you receive will look like this:

```
Subject: New Contact Form: [Subject from form]

New Contact Form Submission

Name: [Name]
Email: [Email]
Phone: [Phone]
Subject: [Subject]

Message:
[Message content]
```

You can reply directly to the email to respond to the customer!

---

## 🎯 Quick Reference

**To receive emails:**
1. Choose Resend or Gmail SMTP
2. Create `.env.local` with credentials
3. Install email package
4. Test the form
5. Check your inbox!

**For production:**
- Add environment variables to Vercel/Netlify
- Redeploy your site

---

## 💡 Tips

1. **Use Resend for production** - It's easier and more reliable
2. **Test locally first** - Make sure emails work before deploying
3. **Check spam folder** - First emails might go to spam
4. **Verify email address** - Make sure contact email in config is correct
5. **Monitor your inbox** - Set up email notifications on your phone

---

## 🆘 Need Help?

If emails still aren't working:

1. Check the terminal/console for error messages
2. Verify all environment variables are set correctly
3. Test your email service credentials separately
4. Check your email service dashboard for errors
5. Review the troubleshooting section above

---

**Once set up, you'll receive an email every time someone contacts you through the form!** 📧✨

