interface SectionHeaderProps {
  title: string
  subtitle?: string
  center?: boolean
  light?: boolean
}

export function SectionHeader({ title, subtitle, center = true, light = false }: SectionHeaderProps) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      <h2 className={`font-heading text-3xl md:text-4xl font-medium mb-3 ${light ? 'text-white' : 'text-primary'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base max-w-xl ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
