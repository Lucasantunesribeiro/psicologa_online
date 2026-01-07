import Image from 'next/image'
import { Section, SectionHeader } from '@/components/Section'
import { IconCard } from '@/components/Card'
import { CTABlock, CTAButton } from '@/components/CTA'
import { Steps } from '@/components/Steps'
import { FAQ } from '@/components/FAQ'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { BUSINESS_WHATSAPP, SESSION_INFO } from '@/lib/constants'
import { paraQuemEh, abordagens, comoFuncionaOnline, faq, cta } from '@/lib/content'
import { getPersonSchema, getProfessionalServiceSchema, getWebSiteSchema } from '@/lib/json-ld'

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            getPersonSchema(),
            getProfessionalServiceSchema(),
            getWebSiteSchema(),
          ]),
        }}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <Section className="pt-8 md:pt-16 pb-16 md:pb-24">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-balance mb-6">
                  Um espaço seguro para cuidar da sua saúde emocional
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance">
                  Atendimento psicológico online com abordagem humanizada.
                  Para ansiedade, estresse, relacionamentos e autoconhecimento.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <CTAButton
                    phoneNumber={BUSINESS_WHATSAPP}
                    message={cta.whatsapp.greeting}
                    size="lg"
                  >
                    {cta.primary.text}
                  </CTAButton>
                  {cta.primary.subtext && (
                    <p className="text-sm text-muted-foreground self-center">
                      {cta.primary.subtext}
                    </p>
                  )}
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4 text-center border-t pt-6">
                  <div>
                    <p className="text-2xl font-serif font-semibold text-primary">50min</p>
                    <p className="text-sm text-muted-foreground">por sessão</p>
                  </div>
                  <div>
                    <p className="text-2xl font-serif font-semibold text-primary">100%</p>
                    <p className="text-sm text-muted-foreground">online</p>
                  </div>
                  <div>
                    <p className="text-2xl font-serif font-semibold text-primary">Sigilo</p>
                    <p className="text-sm text-muted-foreground">garantido</p>
                  </div>
                </div>
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/psy/hero.jpg"
                  alt="Ambiente acolhedor para atendimento psicológico"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Section>

        {/* Como Posso Ajudar */}
        <Section variant="muted">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Como posso ajudar"
              subtitle="Trabalho com adultos e adolescentes em questões como:"
              centered
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paraQuemEh.map((item) => (
                <IconCard
                  key={item.title}
                  icon={item.icon as any}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </Section>

        {/* Abordagens */}
        <Section>
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Abordagens que utilizo"
              subtitle="Cada pessoa é única. Adapto as técnicas às suas necessidades específicas."
              centered
            />
            <div className="grid md:grid-cols-3 gap-8">
              {abordagens.map((abordagem) => (
                <div
                  key={abordagem.name}
                  className="bg-card border border-border rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-serif text-xl md:text-2xl font-semibold mb-4">
                    {abordagem.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {abordagem.description}
                  </p>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Como funciona:</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {abordagem.howItWorks}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Indicado para:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {abordagem.goodFor.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Como Funciona Online */}
        <Section variant="muted">
          <div className="container container-narrow">
            <SectionHeader
              title="Como funciona o atendimento online"
              subtitle="Processo simples, acolhedor e totalmente confidencial"
              centered
            />
            <Steps steps={comoFuncionaOnline} />
            <div className="mt-12 bg-accent/10 border border-accent/30 rounded-xl p-6 text-center">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Privacidade garantida:</strong> Uso plataformas seguras ({SESSION_INFO.platform}).
                Todo conteúdo é protegido por sigilo profissional e LGPD.
              </p>
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section>
          <div className="container container-narrow">
            <SectionHeader
              title="Perguntas frequentes"
              subtitle="Tire suas dúvidas sobre o processo terapêutico"
              centered
            />
            <FAQ items={faq} />
          </div>
        </Section>

        {/* CTA Final */}
        <Section variant="muted">
          <div className="container container-narrow">
            <CTABlock
              phoneNumber={BUSINESS_WHATSAPP}
              message={cta.whatsapp.greeting}
              title="Pronto para começar?"
              description="Entre em contato pelo WhatsApp e vamos conversar sobre como posso ajudar você."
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
