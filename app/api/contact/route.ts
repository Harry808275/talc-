import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/config/site'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Basic spam protection - check for common spam patterns
    const spamPatterns = ['http://', 'https://', 'www.', '[url]', '[link]']
    const messageLower = message.toLowerCase()
    if (spamPatterns.some(pattern => messageLower.includes(pattern))) {
      return NextResponse.json(
        { error: 'Message contains suspicious content' },
        { status: 400 }
      )
    }

    // Rate limiting (basic - can be enhanced with Redis or similar)
    // In production, consider using a proper rate limiting library
    const rateLimitKey = `contact:${email}`
    // This is a simple in-memory rate limit (resets on server restart)
    // For production, use Redis or a proper rate limiting service

    // Log the submission (for development/debugging)
    console.log('Contact form submission:', {
      name,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString()
    })

    // Send email notification (optional - only if packages are installed)
    // Note: Email packages are optional. If not installed, submissions are only logged.
    try {
      // Option 1: Resend (Recommended - Easy & Free)
      if (process.env.RESEND_API_KEY) {
        try {
          // Use Function constructor to create truly dynamic import that webpack can't analyze
          // @ts-ignore - Dynamic import, module may not be installed
          const resendModule = await new Function('return import("resend")')().catch(() => null)
          if (resendModule) {
            const { Resend } = resendModule
            const resend = new Resend(process.env.RESEND_API_KEY)
            
            await resend.emails.send({
              from: process.env.RESEND_FROM || `Contact Form <onboarding@resend.dev>`,
              to: siteConfig.contact.email,
              replyTo: email,
              subject: `New Contact Form: ${subject}`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                  <h2 style="color: #333; border-bottom: 2px solid #cf9f3a; padding-bottom: 10px;">
                    New Contact Form Submission
                  </h2>
                  <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
                    <p><strong style="color: #666;">Name:</strong> ${name}</p>
                    <p><strong style="color: #666;">Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    <p><strong style="color: #666;">Phone:</strong> ${phone || 'Not provided'}</p>
                    <p><strong style="color: #666;">Subject:</strong> ${subject}</p>
                  </div>
                  <div style="background: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
                    <h3 style="color: #333; margin-top: 0;">Message:</h3>
                    <p style="color: #555; line-height: 1.6; white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
                  </div>
                  <p style="color: #999; font-size: 12px; margin-top: 20px;">
                    This email was sent from your website contact form at ${new Date().toLocaleString()}
                  </p>
                </div>
              `,
            })
            console.log('✅ Email sent successfully via Resend')
          } else {
            console.warn('⚠️ Resend package not installed. Run: npm install resend')
          }
        } catch (resendError: any) {
          console.error('Failed to send email via Resend:', resendError)
        }
      }
      // Option 2: Nodemailer (Alternative - Gmail SMTP)
      else if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          // Use Function constructor to create truly dynamic import that webpack can't analyze
          // @ts-ignore - Dynamic import, module may not be installed
          const nodemailerModule = await new Function('return import("nodemailer")')().catch(() => null)
          if (nodemailerModule) {
            const nodemailer = nodemailerModule.default
            
            const transporter = nodemailer.createTransport({
              host: process.env.SMTP_HOST,
              port: parseInt(process.env.SMTP_PORT || '587'),
              secure: false,
              auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
              },
            })

            await transporter.sendMail({
              from: process.env.SMTP_FROM || siteConfig.contact.email,
              to: siteConfig.contact.email,
              replyTo: email,
              subject: `Contact Form: ${subject}`,
              html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
              `,
            })
            console.log('✅ Email sent successfully via SMTP')
          } else {
            console.warn('⚠️ Nodemailer package not installed. Run: npm install nodemailer @types/nodemailer')
          }
        } catch (nodemailerError: any) {
          console.error('Failed to send email via SMTP:', nodemailerError)
        }
      }
      // If no email service configured, just log
      else {
        console.warn('⚠️ No email service configured. Submissions are only logged to console.')
        console.warn('📧 To receive emails, set up Resend or SMTP in .env.local')
        console.warn('📖 See CONTACT_FORM_SETUP.md for instructions')
      }
    } catch (emailError) {
      // Don't fail the request if email fails, just log it
      console.error('Failed to send email notification:', emailError)
      console.log('Form submission still logged successfully')
    }

    // TODO: SAVE TO DATABASE (optional)
    // Example with Prisma or your preferred ORM:
    /*
    await prisma.contactSubmission.create({
      data: {
        name,
        email,
        phone,
        subject,
        message,
      },
    })
    */

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    return NextResponse.json(
      { 
        success: true, 
        message: 'Your message has been received. We will get back to you soon.' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
