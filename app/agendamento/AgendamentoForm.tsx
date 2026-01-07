'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { BUSINESS_WHATSAPP } from '@/lib/constants'
import { cn } from '@/lib/utils'

const MOTIVOS = [
  'Ansiedade',
  'Depressão ou tristeza persistente',
  'Problemas de relacionamento',
  'Autoestima e autoconhecimento',
  'Estresse e esgotamento',
  'Luto ou perdas',
  'Transição de vida (carreira, mudança, etc.)',
  'Outro',
]

const TURNOS = [
  'Manhã (8h - 12h)',
  'Tarde (12h - 18h)',
  'Noite (18h - 20h)',
  'Sem preferência',
]

export function AgendamentoForm() {
  const [nome, setNome] = useState('')
  const [motivo, setMotivo] = useState('')
  const [turno, setTurno] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!nome || !motivo || !turno) {
      alert('Por favor, preencha todos os campos.')
      return
    }

    const message = `Olá! Meu nome é ${nome}.\n\nGostaria de agendar uma sessão.\n\nMotivo principal: ${motivo}\nTurno preferido: ${turno}`

    const whatsappUrl = buildWhatsAppLink(BUSINESS_WHATSAPP, message)
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="bg-card border border-border rounded-xl p-8 md:p-12">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Nome */}
        <div>
          <label
            htmlFor="nome"
            className="block text-sm font-semibold mb-3"
          >
            Seu nome
          </label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={cn(
              'w-full px-4 py-3 rounded-lg border border-input bg-background',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              'text-base'
            )}
            placeholder="Como você gostaria de ser chamado(a)?"
            required
          />
        </div>

        {/* Motivo */}
        <div>
          <label className="block text-sm font-semibold mb-3">
            O que te traz aqui? (motivo principal)
          </label>
          <div className="grid sm:grid-cols-2 gap-3">
            {MOTIVOS.map((motivoOption) => (
              <label
                key={motivoOption}
                className={cn(
                  'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                  motivo === motivoOption
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <input
                  type="radio"
                  name="motivo"
                  value={motivoOption}
                  checked={motivo === motivoOption}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-4 h-4 text-primary focus:ring-2 focus:ring-ring"
                  required
                />
                <span className="text-sm">{motivoOption}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Turno */}
        <div>
          <label className="block text-sm font-semibold mb-3">
            Turno preferido para as sessões
          </label>
          <div className="grid sm:grid-cols-2 gap-3">
            {TURNOS.map((turnoOption) => (
              <label
                key={turnoOption}
                className={cn(
                  'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                  turno === turnoOption
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <input
                  type="radio"
                  name="turno"
                  value={turnoOption}
                  checked={turno === turnoOption}
                  onChange={(e) => setTurno(e.target.value)}
                  className="w-4 h-4 text-primary focus:ring-2 focus:ring-ring"
                  required
                />
                <span className="text-sm">{turnoOption}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Botão Submit */}
        <button
          type="submit"
          className={cn(
            'w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg',
            'bg-primary text-primary-foreground hover:bg-primary/90',
            'text-lg font-medium transition-all shadow-sm hover:shadow-md',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
          )}
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>Continuar no WhatsApp</span>
        </button>

        <p className="text-sm text-center text-muted-foreground">
          Ao clicar, você será redirecionado para o WhatsApp com uma mensagem pronta.
          Você pode editá-la antes de enviar.
        </p>
      </form>
    </div>
  )
}
