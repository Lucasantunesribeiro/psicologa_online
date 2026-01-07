import { cn } from '@/lib/utils'

interface Step {
  step: number
  title: string
  description: string
}

interface StepsProps {
  steps: Step[]
  className?: string
}

export function Steps({ steps, className }: StepsProps) {
  return (
    <div className={cn('grid gap-8 md:gap-12', className)}>
      {steps.map((item, index) => (
        <div key={item.step} className="flex gap-6 md:gap-8 group">
          <div className="flex-shrink-0">
            <div
              className={cn(
                'w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center',
                'bg-primary/10 border-2 border-primary/30',
                'group-hover:bg-primary/20 transition-colors'
              )}
            >
              <span
                className="text-xl md:text-2xl font-serif font-semibold text-primary"
                aria-label={`Passo ${item.step}`}
              >
                {item.step}
              </span>
            </div>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl md:text-2xl font-serif font-semibold mb-3">
              {item.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              {item.description}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div
              className="absolute left-[23px] md:left-[31px] w-0.5 h-8 bg-border mt-16 md:mt-20 hidden sm:block"
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  )
}
