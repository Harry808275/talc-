import Link from 'next/link'
import { siteConfig } from '@/config/site'

interface LogoProps {
  className?: string
  variant?: 'default' | 'footer'
}

export default function Logo({ className = '', variant = 'default' }: LogoProps) {
  const baseClasses = "font-bold tracking-tight transition-all duration-300 hover:scale-105"
  
  // Different sizes for different contexts
  const sizeClasses = variant === 'footer' 
    ? 'text-2xl md:text-3xl' 
    : 'text-2xl md:text-3xl lg:text-4xl'
  
  return (
    <Link 
      href="/" 
      className={`${baseClasses} ${sizeClasses} ${className}`}
      aria-label={`${siteConfig.company.name} - ${siteConfig.company.tagline}`}
    >
      <span 
        className="bg-clip-text text-transparent drop-shadow-sm"
        aria-hidden="false"
        style={{
          fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
          letterSpacing: '-0.03em',
          fontWeight: 800,
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
          backgroundImage: `linear-gradient(to right, #1f2937, ${siteConfig.colors.primary}, #1f2937)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {siteConfig.company.name}
      </span>
    </Link>
  )
}

