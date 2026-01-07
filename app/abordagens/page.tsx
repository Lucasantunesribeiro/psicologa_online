import type { Metadata } from 'next'
import { Section, SectionHeader } from '@/components/Section'
import { CTABlock } from '@/components/CTA'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { BUSINESS_WHATSAPP } from '@/lib/constants'
import { abordagens, cta } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Abordagens',
  description: 'Conheça as abordagens terapêuticas utilizadas: TCC, Humanista e Integrativa.',
}

export default function AbordagensPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <Section className="pt-8 md:pt-16">
          <div className="container container-narrow">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">
                Abordagens Terapêuticas
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
                Cada pessoa é única, com necessidades e ritmos diferentes. Por isso, utilizo diferentes abordagens
                terapêuticas, adaptando as técnicas ao que funciona melhor para você.
              </p>
            </div>
          </div>
        </Section>

        {/* O que é uma abordagem */}
        <Section variant="muted">
          <div className="container container-narrow">
            <div className="bg-card border border-border rounded-xl p-8 md:p-12">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-4">
                O que é uma abordagem terapêutica?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                É o conjunto de teorias e técnicas que guiam o trabalho do psicólogo. Cada abordagem tem sua própria
                forma de entender o sofrimento humano e propor caminhos para o bem-estar.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Não existe abordagem &ldquo;melhor&rdquo; ou &ldquo;pior&rdquo;</strong> — cada uma tem seus pontos fortes
                e pode ser mais adequada dependendo da sua questão e do que você busca neste momento.
              </p>
            </div>
          </div>
        </Section>

        {/* Abordagens detalhadas */}
        {abordagens.map((abordagem, index) => (
          <Section
            key={abordagem.name}
            variant={index % 2 === 0 ? 'default' : 'muted'}
          >
            <div className="container container-narrow">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  {abordagem.name}
                </h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">O que é</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {abordagem.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Como funciona na prática</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {abordagem.howItWorks}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Especialmente indicado para</h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {abordagem.goodFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <span className="text-primary font-bold text-xl">•</span>
                          <span className="pt-0.5">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Section>
        ))}

        {/* Como escolho a abordagem */}
        <Section>
          <div className="container container-narrow">
            <SectionHeader
              title="Como escolho a abordagem para você"
              centered
            />
            <div className="bg-accent/10 border border-accent/30 rounded-xl p-8 md:p-12">
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Você não precisa escolher uma abordagem sozinho.</strong> Na primeira sessão,
                  conversamos sobre o que você está buscando, suas dificuldades e objetivos.
                </p>
                <p>
                  Com base nisso, sugiro a abordagem (ou combinação de abordagens) que pode fazer mais sentido para você.
                  Sempre com transparência: vou explicar o que estamos fazendo e por quê.
                </p>
                <p>
                  <strong className="text-foreground">O processo pode mudar ao longo do tempo.</strong> Às vezes começamos com uma abordagem
                  e, conforme avançamos, percebemos que outra técnica pode ajudar mais. Isso é normal e saudável.
                </p>
                <p className="border-l-4 border-primary pl-6 italic">
                  &ldquo;A melhor abordagem é aquela que funciona para você, neste momento específico da sua vida.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* CTA */}
        <Section variant="muted">
          <div className="container container-narrow">
            <CTABlock
              phoneNumber={BUSINESS_WHATSAPP}
              message={cta.whatsapp.greeting}
              title="Ainda tem dúvidas sobre as abordagens?"
              description="Entre em contato e conversamos sobre qual abordagem pode fazer mais sentido para você."
              buttonText="Conversar no WhatsApp"
              buttonSubtext={cta.primary.subtext}
            />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  )
}
