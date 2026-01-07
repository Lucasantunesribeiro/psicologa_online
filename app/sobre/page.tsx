import type { Metadata } from 'next'
import Image from 'next/image'
import { Section, SectionHeader } from '@/components/Section'
import { Card } from '@/components/Card'
import { CTABlock } from '@/components/CTA'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { BUSINESS_WHATSAPP } from '@/lib/constants'
import { bio, cta } from '@/lib/content'
import { getPersonSchema } from '@/lib/json-ld'

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'Conheça minha abordagem humanizada e meus valores no atendimento psicológico online.',
}

export default function SobrePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPersonSchema()),
        }}
      />
      <Header />
      <main>
        {/* Hero */}
        <Section className="pt-8 md:pt-16">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">
                Sobre mim e minha abordagem
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
                {bio.short}
              </p>
            </div>

            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-xl mb-16">
              <Image
                src="/psy/portrait.jpg"
                alt="Retrato profissional"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>
        </Section>

        {/* Bio expandida */}
        <Section variant="muted">
          <div className="container container-narrow">
            <div className="prose prose-lg max-w-none">
              <div className="text-muted-foreground leading-relaxed space-y-4">
                {bio.full.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Valores */}
        <Section>
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Valores que guiam meu trabalho"
              centered
            />
            <div className="grid md:grid-cols-3 gap-8">
              {bio.values.map((value) => (
                <Card key={value.title} variant="elevated">
                  <h3 className="font-serif text-2xl font-semibold mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Formação (placeholder) */}
        <Section variant="muted">
          <div className="container container-narrow">
            <SectionHeader
              title="Formação e credenciais"
              centered
            />
            <Card variant="bordered">
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">
                    Graduação em Psicologia
                  </h3>
                  <p className="text-muted-foreground">
                    Universidade Federal (Exemplo) - 2015
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">
                    Especialização em Terapia Cognitivo-Comportamental
                  </h3>
                  <p className="text-muted-foreground">
                    Instituto de Psicologia (Exemplo) - 2017
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">
                    Formação em Abordagem Humanista
                  </h3>
                  <p className="text-muted-foreground">
                    Centro de Estudos (Exemplo) - 2018
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">CRP:</strong> 00/000000 (Exemplo - este é um site demonstrativo)
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* Ética profissional */}
        <Section>
          <div className="container container-narrow">
            <SectionHeader
              title="Compromisso ético"
              centered
            />
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 md:p-12">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Todo o meu trabalho é regido pelo <strong className="text-foreground">Código de Ética Profissional do Psicólogo</strong> (Resolução CFP 010/05),
                que garante seus direitos como paciente:
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Sigilo absoluto de tudo que é conversado nas sessões</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Respeito à sua autonomia e decisões</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Ausência de julgamento moral, religioso ou político</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Proteção de seus dados pessoais (LGPD)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Direito de interromper o processo quando quiser, sem justificativas</span>
                </li>
              </ul>
            </div>
          </div>
        </Section>

        {/* CTA */}
        <Section variant="muted">
          <div className="container container-narrow">
            <CTABlock
              phoneNumber={BUSINESS_WHATSAPP}
              message={cta.whatsapp.greeting}
              title="Vamos conversar?"
              description="Entre em contato para saber mais ou agendar sua primeira sessão."
              buttonText={cta.primary.text}
              buttonSubtext={cta.primary.subtext}
            />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  )
}
