import type { Metadata } from 'next'
import { Inter, Cormorant } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://psicologia-online-demo.vercel.app'),
  title: {
    default: 'Psicologia Online | Atendimento Humanizado e Acolhedor',
    template: '%s | Psicologia Online',
  },
  description: 'Atendimento psicológico online com abordagem humanizada. Espaço seguro para ansiedade, estresse, autoconhecimento e relacionamentos. Agende sua sessão.',
  keywords: ['psicologia online', 'terapia online', 'psicólogo', 'ansiedade', 'autoconhecimento', 'atendimento psicológico'],
  authors: [{ name: 'Psicologia Online Demo' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Psicologia Online',
    title: 'Psicologia Online | Atendimento Humanizado e Acolhedor',
    description: 'Atendimento psicológico online com abordagem humanizada. Espaço seguro para ansiedade, estresse e autoconhecimento.',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  )
}
