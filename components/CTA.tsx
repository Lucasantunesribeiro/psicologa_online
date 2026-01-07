'use client'

import { MessageCircle, ArrowRight } from 'lucide-react'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

interface CTAButtonProps {
  phoneNumber: string
  message: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'default' | 'lg'
  className?: string
  showIcon?: boolean
}

export function CTAButton({
  phoneNumber,
  message,
  children,
  variant = 'primary',
  size = 'default',
  className,
  showIcon = true,
}: CTAButtonProps) {
  const whatsappUrl = buildWhatsAppLink(phoneNumber, message)

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        size === 'default' && 'px-6 py-3 text-base',
        size === 'lg' && 'px-8 py-4 text-lg',
        variant === 'primary' &&
          'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md',
        variant === 'secondary' &&
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        variant === 'outline' &&
          'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground',
        className
      )}
      aria-label={`Enviar mensagem via WhatsApp: ${message.substring(0, 50)}`}
    >
      {showIcon && <MessageCircle className="w-5 h-5" aria-hidden="true" />}
      <span>{children}</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </a>
  )
}

interface CTABlockProps {
  phoneNumber: string
  message: string
  title: string
  description?: string
  buttonText: string
  buttonSubtext?: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function CTABlock({
  phoneNumber,
  message,
  title,
  description,
  buttonText,
  buttonSubtext,
  variant = 'primary',
  className,
}: CTABlockProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-8 md:p-12 text-center',
        variant === 'primary' && 'bg-primary/5 border border-primary/20',
        variant === 'secondary' && 'bg-secondary',
        className
      )}
    >
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-semibold mb-4 text-balance">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          {description}
        </p>
      )}
      <div className="flex flex-col items-center gap-3">
        <CTAButton phoneNumber={phoneNumber} message={message} size="lg">
          {buttonText}
        </CTAButton>
        {buttonSubtext && (
          <p className="text-sm text-muted-foreground">{buttonSubtext}</p>
        )}
      </div>
    </div>
  )
}
