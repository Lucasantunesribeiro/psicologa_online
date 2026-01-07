import { cn } from '@/lib/utils'

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  variant?: 'default' | 'muted'
}

export function Section({ children, className, id, variant = 'default' }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'section-spacing',
        variant === 'muted' && 'bg-muted/30',
        className
      )}
    >
      {children}
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12 md:mb-16',
        centered && 'text-center mx-auto max-w-3xl',
        className
      )}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-balance mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground text-balance">
          {subtitle}
        </p>
      )}
    </div>
  )
}
