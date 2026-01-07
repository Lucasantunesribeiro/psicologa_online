# 🧠 Psicologia Online - Site Demo

Site demonstrativo de psicologia online com design calmante, humano e profissional. Desenvolvido com Next.js 15, TypeScript, Tailwind CSS e shadcn/ui.

## ✨ Características

- **Design Humano**: Estética calmante com cores terrosas, tipografia elegante (Inter + Cormorant)
- **Agendamento via WhatsApp**: Fluxo completo de agendamento integrado ao WhatsApp
- **SEO Otimizado**: Metadata completo, JSON-LD Schema, sitemap e robots.txt
- **Acessibilidade**: Foco visível, aria-labels, contraste adequado, navegação por teclado
- **Performance**: Imagens otimizadas, Server Components, bundle pequeno
- **Mobile-First**: Totalmente responsivo e otimizado para dispositivos móveis

## 🚀 Deploy Rápido na Vercel

1. Faça fork deste repositório
2. Conecte à Vercel (import project)
3. Configure as variáveis (se necessário)
4. Deploy!

## 📋 Pré-requisitos

- Node.js 22+
- npm ou pnpm

## 🛠️ Instalação e Desenvolvimento

```bash
# Instalar dependências
npm install

# Baixar imagens (opcional, mas recomendado)
npm run fetch-assets

# Iniciar servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📦 Scripts Disponíveis

```bash
npm run dev          # Inicia servidor de desenvolvimento (Turbopack)
npm run build        # Cria build de produção
npm start            # Inicia servidor de produção
npm run lint         # Roda ESLint
npm run fetch-assets # Baixa imagens do Unsplash para public/psy/
```

## ⚙️ Configuração

### 1. WhatsApp do Negócio

Edite `lib/constants.ts`:

```typescript
// Substitua pelo número real no formato E.164 (sem símbolos)
export const BUSINESS_WHATSAPP = '5511999999999' // 55 + DDD + número
```

### 2. WhatsApp do Desenvolvedor (Lucas)

Já está configurado em `lib/constants.ts`:

```typescript
export const LUCAS_WHATSAPP = '5521996805944'
```

Esse número aparece no footer com CTA "Quero um site assim".

### 3. Dados do Negócio

Edite `lib/constants.ts`:

```typescript
export const BUSINESS_NAME = 'Seu Nome ou Nome do Consultório'
export const BUSINESS_EMAIL = 'seu@email.com.br'
export const LOCATION = 'Cidade - Estado'
export const OPENING_HOURS = {
  weekdays: 'Segunda a Sexta: 8h às 20h',
  saturday: 'Sábado: 9h às 14h',
  sunday: 'Domingo: Fechado',
}
```

### 4. Conteúdo do Site

Edite `lib/content.ts` para alterar:

- **Bio**: Biografia curta e completa
- **Valores**: Princípios que guiam o trabalho
- **Para quem é**: Público-alvo e questões atendidas
- **Abordagens**: Terapias utilizadas
- **Como funciona online**: Passos do processo
- **FAQ**: Perguntas e respostas
- **Microcopy dos CTAs**: Textos dos botões

### 5. Imagens

#### Opção A: Usar o script automatizado (recomendado)

```bash
npm run fetch-assets
```

Isso baixa imagens gratuitas do Unsplash para `public/psy/`.

#### Opção B: Substituir manualmente

Coloque suas próprias imagens em `public/psy/`:

- `hero.jpg` (1920x2400px ou similar, aspecto 4:5)
- `portrait.jpg` (800x800px ou similar)
- `calm-1.jpg`, `calm-2.jpg`, `calm-3.jpg`, `calm-4.jpg` (1200x800px)

**Importante**: Use imagens reais e profissionais. Evite fotos genéricas de banco de imagens muito óbvias.

#### Opção C: Customizar as URLs no script

Edite `scripts/fetch-assets.ts` e substitua as URLs do Unsplash pelas suas preferidas.

## 🎨 Customização de Design

### Cores

Edite `app/globals.css`:

```css
:root {
  --background: 33 33% 97%;        /* Fundo principal */
  --foreground: 0 0% 10%;          /* Texto principal */
  --primary: 24 40% 55%;           /* Cor primária (botões, destaques) */
  --accent: 160 35% 65%;           /* Cor de acento */
  --muted: 33 15% 95%;             /* Fundos sutis */
  /* ... outras variáveis ... */
}
```

Use [uicolors.app](https://uicolors.app/create) para gerar paletas HSL.

### Tipografia

As fontes são carregadas via `next/font` em `app/layout.tsx`:

```typescript
const inter = Inter({ ... })           // Fonte sans-serif
const cormorant = Cormorant({ ... })   // Fonte serif (títulos)
```

Para trocar:
1. Importe outra fonte de `next/font/google`
2. Atualize as variáveis CSS
3. Aplique no tailwind.config.ts

## 📱 Estrutura de Rotas

```
/                  → Página inicial (hero + seções)
/sobre             → Biografia, valores, formação
/abordagens        → Explicação das abordagens terapêuticas
/agendamento       → Formulário + fluxo para WhatsApp
```

## 🧩 Componentes Principais

```
components/
  ├── Header.tsx          # Navegação principal
  ├── Footer.tsx          # Rodapé com contatos + link desenvolvedor
  ├── Section.tsx         # Container de seções
  ├── Card.tsx            # Cards genéricos e com ícones
  ├── CTA.tsx             # Botões e blocos de call-to-action
  ├── Steps.tsx           # Passos numerados
  └── FAQ.tsx             # Accordion de perguntas
```

## 🔍 SEO

### Metadata

Cada página tem metadata configurado via `export const metadata` (Next.js 15).

### JSON-LD Schema

- **Home**: Person + ProfessionalService + WebSite
- **Sobre**: Person

### Sitemap e Robots

Gerados automaticamente via:
- `app/sitemap.ts`
- `app/robots.ts`

## 📊 Checklist de Deploy na Vercel

- [ ] Trocar `BUSINESS_WHATSAPP` em `lib/constants.ts`
- [ ] Editar `BUSINESS_NAME`, `BUSINESS_EMAIL`, `LOCATION` em `lib/constants.ts`
- [ ] Revisar/editar todo conteúdo em `lib/content.ts`
- [ ] Baixar ou substituir imagens em `public/psy/`
- [ ] Atualizar `metadataBase` em `app/layout.tsx` com URL final
- [ ] Atualizar URL em `app/sitemap.ts` e `app/robots.ts`
- [ ] Rodar `npm run build` localmente para testar
- [ ] Fazer commit e push
- [ ] Conectar repositório à Vercel
- [ ] Deploy!

## 🎯 Avisos Importantes

### Site Demonstrativo

Este é um site **educacional e demonstrativo**. Inclui avisos éticos:

- Aviso de emergência no footer e página de agendamento
- Texto explicativo de que é um DEMO
- CRP placeholder (não use CRP real se não for o profissional)

### LGPD e Privacidade

Se for usar em produção com dados reais:

- Adicione Política de Privacidade
- Configure Termos de Uso
- Implemente cookie consent se necessário
- Use HTTPS (Vercel faz automaticamente)

### WhatsApp Business API

O link usa `wa.me` (funciona para qualquer WhatsApp). Para experiência profissional:

- Configure WhatsApp Business no número
- Adicione mensagem automática de boas-vindas
- Configure horário de atendimento

## 🛡️ Segurança

- Nunca commite `.env` com dados sensíveis
- Use variáveis de ambiente para dados críticos (se houver backend)
- Não exponha CRP ou dados pessoais reais em DEMO

## 📞 Contato do Desenvolvedor

**Lucas Antunes Ferreira**
WhatsApp: [+55 21 99680-5944](https://wa.me/5521996805944)

CTA "Quero um site assim" já configurado no footer.

## 🙏 Créditos

- Design inspirado em referências de sites de psicologia humanizados
- Imagens: [Unsplash](https://unsplash.com) (royalty-free)
- Ícones: [Lucide React](https://lucide.dev)
- Framework: [Next.js](https://nextjs.org)
- Fonts: [Google Fonts](https://fonts.google.com)

## 📄 Licença

Este projeto é um trabalho demonstrativo. Você pode usar livremente como base para seus próprios projetos.

---

**Desenvolvido com cuidado por Lucas Antunes Ferreira**
