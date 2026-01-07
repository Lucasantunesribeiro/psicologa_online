import { BUSINESS_NAME, BUSINESS_EMAIL, BUSINESS_WHATSAPP, LOCATION } from './constants'

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: BUSINESS_NAME.replace(' - DEMO', ''),
    jobTitle: 'Psicóloga',
    email: BUSINESS_EMAIL,
    telephone: `+${BUSINESS_WHATSAPP}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Brasil',
      addressCountry: 'BR',
    },
  }
}

export function getProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: BUSINESS_NAME.replace(' - DEMO', ''),
    description: 'Atendimento psicológico online com abordagem humanizada',
    provider: {
      '@type': 'Person',
      name: BUSINESS_NAME.replace(' - DEMO', ''),
      jobTitle: 'Psicóloga',
    },
    serviceType: 'Psicologia Clínica',
    areaServed: {
      '@type': 'Country',
      name: 'Brasil',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://psicologia-online-demo.vercel.app',
      servicePhone: `+${BUSINESS_WHATSAPP}`,
      serviceSmsNumber: `+${BUSINESS_WHATSAPP}`,
    },
  }
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BUSINESS_NAME,
    url: 'https://psicologia-online-demo.vercel.app',
    description: 'Atendimento psicológico online humanizado',
    inLanguage: 'pt-BR',
  }
}
