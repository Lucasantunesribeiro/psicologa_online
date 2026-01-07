import { cn } from '@/lib/utils'
import * as LucideIcons from 'lucide-react'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'bordered' | 'elevated'
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg p-6 md:p-8',
        variant === 'default' && 'bg-card',
        variant === 'bordered' && 'bg-card border border-border',
        variant === 'elevated' && 'bg-card shadow-sm hover:shadow-md transition-shadow',
        className
      )}
    >
      {children}
    </div>
  )
}

interface IconCardProps {
  icon: keyof typeof LucideIcons
  title: string
  description: string
  className?: string
}

export function IconCard({ icon, title, description, className }: IconCardProps) {
  const IconComponent = LucideIcons[icon] as React.ComponentType<{ className?: string }>

  if (!IconComponent) {
    console.warn(`Icon "${icon}" not found in lucide-react`)
    return null
  }

  return (
    <Card variant="elevated" className={className}>
      <div className="flex flex-col gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <IconComponent className="w-6 h-6 text-primary" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  )
}
