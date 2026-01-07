import Link from 'next/link'
import { MessageCircle, Mail, MapPin, Clock, Code } from 'lucide-react'
import { BUSINESS_NAME, BUSINESS_EMAIL, LOCATION, OPENING_HOURS, LUCAS_WHATSAPP, BUSINESS_WHATSAPP } from '@/lib/constants'
import { buildWhatsAppLink, formatPhoneNumber } from '@/lib/whatsapp'
import { cta } from '@/lib/content'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* Contato */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppLink(BUSINESS_WHATSAPP, cta.whatsapp.greeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  {formatPhoneNumber(BUSINESS_WHATSAPP)}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  {BUSINESS_EMAIL}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{LOCATION}</span>
              </div>
            </div>
          </div>

          {/* Horários */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Horários</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p>{OPENING_HOURS.weekdays}</p>
                  <p>{OPENING_HOURS.saturday}</p>
                  <p>{OPENING_HOURS.sunday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Sobre
                </Link>
              </li>
              <li>
                <Link
                  href="/abordagens"
                  className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Abordagens
                </Link>
              </li>
              <li>
                <Link
                  href="/agendamento"
                  className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Agendamento
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright e desenvolvedor */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} {BUSINESS_NAME}. Todos os direitos reservados.
          </p>
          <a
            href={buildWhatsAppLink(LUCAS_WHATSAPP, cta.whatsapp.developer)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-2 py-1"
          >
            <Code className="w-4 h-4" aria-hidden="true" />
            <span>Desenvolvido por Lucas Antunes</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
