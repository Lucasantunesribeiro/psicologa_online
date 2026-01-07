# 🏗️ Arquitetura do Projeto

Visão técnica da arquitetura e decisões de design.

## Stack Tecnológica

```
Next.js 15.5         → Framework React com App Router
TypeScript 5.6       → Type safety e developer experience
Tailwind CSS 3.4     → Utility-first CSS framework
Lucide React         → Ícones SVG otimizados
```

## Estrutura de Diretórios

```
psicologia-online/
├── app/                          # App Router do Next.js
│   ├── layout.tsx               # Layout raiz + metadata global
│   ├── page.tsx                 # Página inicial (/)
│   ├── globals.css              # Estilos globais + design tokens
│   ├── sitemap.ts               # Sitemap XML dinâmico
│   ├── robots.ts                # Robots.txt dinâmico
│   ├── abordagens/
│   │   └── page.tsx             # Página de abordagens
│   ├── agendamento/
│   │   ├── page.tsx             # Página de agendamento
│   │   └── AgendamentoForm.tsx  # Formulário client-side
│   └── sobre/
│       └── page.tsx             # Página sobre
│
├── components/                   # Componentes reutilizáveis
│   ├── Header.tsx               # Navegação principal
│   ├── Footer.tsx               # Rodapé com links
│   ├── Section.tsx              # Container de seção + header
│   ├── Card.tsx                 # Cards genéricos e com ícones
│   ├── CTA.tsx                  # Call-to-action + botões WhatsApp
│   ├── Steps.tsx                # Passos numerados
│   └── FAQ.tsx                  # Accordion de perguntas
│
├── lib/                          # Utilitários e configurações
│   ├── constants.ts             # Configurações do negócio
│   ├── content.ts               # Todo o conteúdo do site
│   ├── whatsapp.ts              # Helpers para links wa.me
│   ├── json-ld.ts               # Schema.org JSON-LD
│   └── utils.ts                 # Utilidades (cn, etc)
│
├── public/
│   └── psy/                     # Imagens do site
│       ├── hero.jpg
│       ├── portrait.jpg
│       └── calm-[1-4].jpg
│
├── scripts/
│   └── fetch-assets.ts          # Script para baixar imagens
│
└── [config files]               # next.config, tailwind.config, etc
```

## Padrões de Código

### Server vs Client Components

**Server Components (padrão):**
- Todas as páginas
- Componentes que não precisam de interatividade
- Melhor performance e SEO

**Client Components (`'use client'`):**
- `AgendamentoForm.tsx` - formulário com estado
- `CTA.tsx` - links dinâmicos do WhatsApp
- `FAQ.tsx` - accordion com estado
- `Header.tsx` - navegação com pathname

### Composição de Componentes

```typescript
// Pattern: Compound Components
<Section variant="muted">
  <SectionHeader title="..." subtitle="..." centered />
  <Content />
</Section>

// Pattern: Prop Drilling mínimo
// Dados vêm de lib/content.ts e lib/constants.ts
```

### Tipagem

```typescript
// Preferência por tipos explícitos
interface ComponentProps {
  title: string
  description?: string
  variant?: 'default' | 'muted'
}

// Evitar `any` - usar `unknown` quando necessário
```

## Performance

### Estratégias de Otimização

**1. Static Site Generation (SSG):**
```typescript
// Todas as páginas são geradas em build time
// Resultado: HTML estático ultra-rápido
```

**2. Image Optimization:**
```typescript
// next/image com:
- Lazy loading automático
- Responsive images (srcset)
- AVIF/WebP automático
- Dimensões fixas (sem CLS)
```

**3. Bundle Size:**
```
First Load JS: ~102 kB
Páginas individuais: 1.85 - 2.31 kB

Estratégias:
- Tree shaking automático
- Code splitting por rota
- Apenas Client Components necessários
```

**4. Fonts:**
```typescript
// next/font/google
- Self-hosted automático
- FOUT/FOIT prevention
- font-display: swap
```

### Core Web Vitals Target

```
LCP: < 2.5s   → Hero image otimizada + priority
FID: < 100ms  → Minimal JS, Server Components
CLS: < 0.1    → Dimensões fixas em imagens
```

## SEO

### Metadata por Rota

```typescript
// app/page.tsx
export const metadata: Metadata = { ... }

// Gerado automaticamente no <head>
```

### Schema.org JSON-LD

```typescript
// lib/json-ld.ts
- Person schema (profissional)
- ProfessionalService (serviço)
- WebSite (site)

// Inserido via <script type="application/ld+json">
```

### URLs Amigáveis

```
/                 → Home
/sobre            → Sobre
/abordagens       → Abordagens terapêuticas
/agendamento      → Formulário de agendamento
```

## Acessibilidade

### Implementações

```typescript
// 1. Semantic HTML
<header>, <nav>, <main>, <section>, <footer>

// 2. ARIA Labels
aria-label="Descrição clara"
aria-hidden="true" em ícones decorativos

// 3. Keyboard Navigation
focus-visible:ring-2 em todos os elementos focáveis

// 4. Screen Readers
Estrutura lógica de headings (h1 → h6)
Alt text descritivo em imagens
```

## Design System

### Tokens (HSL)

```css
/* globals.css */
--primary: 24 40% 55%      /* Terra/Terracota */
--accent: 160 35% 65%      /* Verde-água calmo */
--muted: 33 15% 95%        /* Neutro claro */
```

### Tipografia

```typescript
Sans-serif: Inter      → Corpo de texto, UI
Serif: Cormorant       → Títulos, destaques
```

### Spacing System

```css
/* Tailwind base (4px) */
section-spacing: py-16 md:py-24
container-narrow: max-w-4xl mx-auto
```

## WhatsApp Integration

### Helper Function

```typescript
// lib/whatsapp.ts
buildWhatsAppLink(phoneNumber, message)
  → https://wa.me/5511999999999?text=encoded_message

// Format: E.164 (sem símbolos)
// Encoding: encodeURIComponent(message)
```

### CTAs Configurados

```typescript
// Negócio principal
BUSINESS_WHATSAPP → Agendamento de sessões

// Desenvolvedor
LUCAS_WHATSAPP → "Quero um site assim"
```

## Deploy

### Vercel (Recommended)

```bash
# Automático via GitHub
git push → Vercel deploy

# Geração estática
next build → static HTML/CSS/JS
```

### Build Output

```
.next/
├── static/              # Assets estáticos
├── server/              # Server components
└── standalone/          # Self-contained build
```

## Manutenção

### Atualizar Conteúdo

```typescript
// lib/content.ts
// Editar diretamente - não precisa de CMS
```

### Atualizar Imagens

```bash
# Substituir arquivos em public/psy/
# Ou rodar: npm run fetch-assets
```

### Atualizar WhatsApp

```typescript
// lib/constants.ts
export const BUSINESS_WHATSAPP = '5511999999999'
```

## Segurança

### Headers

```typescript
// next.config.ts (pode adicionar)
headers: [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
]
```

### HTTPS

```
Automático na Vercel
Certificado SSL grátis via Let's Encrypt
```

### Environment Variables

```bash
# Nunca commite .env
# Use .env.example como template
# Configure na Vercel Dashboard
```

## Testing (Futuro)

### Recomendações

```typescript
// Unit Tests
Jest + React Testing Library

// E2E Tests
Playwright / Cypress

// Visual Regression
Percy / Chromatic

// Performance
Lighthouse CI
```

## Contribuição

Este é um projeto demonstrativo, mas se quiser melhorar:

1. Fork o repositório
2. Crie branch: `git checkout -b feature/nova-feature`
3. Commit: `git commit -m 'Add: nova feature'`
4. Push: `git push origin feature/nova-feature`
5. Abra Pull Request

---

**Dúvidas sobre a arquitetura?**
WhatsApp: [+55 21 99680-5944](https://wa.me/5521996805944)
