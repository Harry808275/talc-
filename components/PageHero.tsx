interface PageHeroProps {
  title: string
  subtitle?: string
  children?: React.ReactNode
}

export default function PageHero({ title, subtitle, children }: PageHeroProps) {
  return (
    <section 
      className="relative overflow-hidden" 
      style={{ 
        backgroundImage: 'url(/header-background.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '400px',
        paddingTop: '0px',
        paddingBottom: '80px',
        marginTop: '0px'
      }}
    >
      {/* Vector/Wavy Line */}
      <div 
        className="absolute inset-0 pointer-events-none z-0" 
        style={{ 
          backgroundImage: 'url(/Vector.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.9
        }}
      />
      
      <div className="max-w-[1080px] mx-auto px-4 relative z-10" style={{ paddingTop: '80px' }}>
        {children}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-gray-600">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

