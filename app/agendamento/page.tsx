import type { Metadata } from 'next'
import { Section, SectionHeader } from '@/components/Section'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AgendamentoForm } from './AgendamentoForm'
import { emergencyDisclaimer } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Agendamento',
  description: 'Agende sua sessão de psicologia online. Atendimento humanizado e confidencial.',
}

export default function AgendamentoPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <Section className="pt-8 md:pt-16">
          <div className="container container-narrow">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">
                Agendar Sessão
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                Preencha as informações abaixo e entraremos em contato via WhatsApp
                para confirmar seu horário.
              </p>
            </div>
          </div>
        </Section>

        {/* Formulário */}
        <Section variant="muted">
          <div className="container container-narrow">
            <AgendamentoForm />
          </div>
        </Section>

        {/* Aviso importante */}
        <Section>
          <div className="container container-narrow">
            <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-xl p-6 md:p-8">
              <h2 className="font-serif text-xl font-semibold mb-4 text-amber-900 dark:text-amber-200">
                Aviso Importante
              </h2>
              <p className="text-amber-900 dark:text-amber-200 mb-4">
                {emergencyDisclaimer}
              </p>
              <p className="text-sm text-amber-800 dark:text-amber-300">
                Em caso de crise ou emergência psiquiátrica, procure imediatamente um pronto-socorro
                ou ligue para os serviços de emergência.
              </p>
            </div>
          </div>
        </Section>

        {/* Como funciona após o contato */}
        <Section variant="muted">
          <div className="container container-narrow">
            <SectionHeader
              title="O que acontece depois"
              centered
            />
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-serif font-bold text-primary">1</span>
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">
                  Recebo sua mensagem
                </h3>
                <p className="text-sm text-muted-foreground">
                  Respondo em até algumas horas (geralmente mais rápido!)
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-serif font-bold text-primary">2</span>
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">
                  Conversamos brevemente
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tiro dúvidas e encontramos um horário que funcione para você
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-serif font-bold text-primary">3</span>
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">
                  Confirmo e envio o link
                </h3>
                <p className="text-sm text-muted-foreground">
                  Você recebe o link da videochamada e orientações para a sessão
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  )
}
