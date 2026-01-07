# 🚀 Guia de Deploy na Vercel

Este guia passo a passo vai te ajudar a fazer o deploy deste site na Vercel.

## Pré-requisitos

- [ ] Conta no GitHub (gratuita)
- [ ] Conta na Vercel (gratuita)
- [ ] Repositório Git criado

## 1️⃣ Preparar o Projeto

### Atualizar Configurações

**1. WhatsApp e Dados do Negócio**

Edite `lib/constants.ts`:

```typescript
export const BUSINESS_WHATSAPP = '5511999999999' // SEU NÚMERO AQUI
export const BUSINESS_NAME = 'Seu Nome Profissional'
export const BUSINESS_EMAIL = 'seu@email.com.br'
export const LOCATION = 'Sua Cidade - Estado'
```

**2. Conteúdo**

Revise e personalize `lib/content.ts`:
- Bio (curta e completa)
- Valores
- Abordagens
- FAQ
- Todos os textos

**3. Imagens**

Substitua as imagens em `public/psy/` pelas suas próprias:
- `hero.jpg` - Imagem principal do hero
- `portrait.jpg` - Sua foto profissional
- `calm-1.jpg` até `calm-4.jpg` - Imagens de apoio

**4. URL Base**

Edite `app/layout.tsx` (linha com `metadataBase`):

```typescript
metadataBase: new URL('https://seu-dominio.vercel.app'),
```

Edite também:
- `app/sitemap.ts`
- `app/robots.ts`
- `lib/json-ld.ts` (se tiver URL hardcoded)

### Testar Localmente

```bash
npm run build    # Build de produção
npm start        # Testar build localmente
```

Acesse http://localhost:3000 e teste:
- Todas as páginas
- Links do WhatsApp
- Formulário de agendamento
- Menu mobile
- Imagens carregando

## 2️⃣ Criar Repositório Git

### Se ainda não tem repositório:

```bash
git init
git add .
git commit -m "Initial commit: Site de Psicologia Online"
```

### Criar repositório no GitHub:

1. Acesse [github.com/new](https://github.com/new)
2. Nome: `psicologia-online` (ou o que preferir)
3. Privado ou Público (sua escolha)
4. **NÃO** marque "Initialize with README"
5. Clique em "Create repository"

### Conectar e fazer push:

```bash
git remote add origin https://github.com/SEU-USUARIO/psicologia-online.git
git branch -M main
git push -u origin main
```

## 3️⃣ Deploy na Vercel

### Opção A: Via Interface Web (Mais Fácil)

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub
3. Clique em "Add New..." → "Project"
4. Selecione o repositório `psicologia-online`
5. Deixe as configurações padrão (Vercel detecta Next.js automaticamente)
6. Clique em "Deploy"

**Pronto!** Em ~2 minutos seu site estará no ar.

### Opção B: Via CLI (Avançado)

```bash
npm i -g vercel
vercel login
vercel
```

Siga o wizard interativo.

## 4️⃣ Configurações Pós-Deploy

### Adicionar Domínio Customizado (Opcional)

1. No dashboard da Vercel, vá em "Settings" → "Domains"
2. Adicione seu domínio (ex: `psicologia.com.br`)
3. Configure DNS conforme instruções da Vercel
4. Aguarde propagação (pode levar até 48h)

### Variáveis de Ambiente (Se Necessário)

Se você criar variáveis de ambiente no futuro:

1. Vercel Dashboard → Settings → Environment Variables
2. Adicione as variáveis
3. Redeploy o projeto

### Analytics (Opcional)

Vercel oferece analytics gratuito:
1. Ative em "Analytics" no dashboard
2. Veja métricas de Web Vitals automaticamente

## 5️⃣ Atualizações Futuras

Sempre que fizer alterações:

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

A Vercel fará **deploy automático** a cada push para `main`.

### Preview Branches

Crie uma branch para testar mudanças:

```bash
git checkout -b teste-nova-feature
# faça alterações
git push origin teste-nova-feature
```

Vercel cria um preview automático com URL única.

## 6️⃣ Checklist Final Pré-Deploy

### Obrigatório
- [ ] Alterei `BUSINESS_WHATSAPP` para meu número
- [ ] Alterei `BUSINESS_NAME` e `BUSINESS_EMAIL`
- [ ] Revisei todo conteúdo em `lib/content.ts`
- [ ] Troquei imagens em `public/psy/` por imagens reais
- [ ] Testei `npm run build` sem erros
- [ ] Testei todos os links do WhatsApp localmente
- [ ] Repositório Git criado e com push feito

### Recomendado
- [ ] Adicionei CRP real (se for psicóloga/o registrada/o)
- [ ] Removi texto "DEMO" de `BUSINESS_NAME`
- [ ] Configurei domínio customizado
- [ ] Testei em mobile real
- [ ] Rodei Lighthouse e score > 90
- [ ] Testei formulário de agendamento completo

### Opcional
- [ ] Configurei Google Analytics
- [ ] Adicionei política de privacidade
- [ ] Configurei WhatsApp Business com mensagem automática
- [ ] Criei perfil Instagram/LinkedIn para divulgar

## 🆘 Problemas Comuns

### Build falha na Vercel

**Erro de TypeScript:**
```bash
# Rode localmente para ver erro completo
npm run build
```

**Erro de imagens:**
- Verifique se todas as imagens existem em `public/psy/`
- Tamanhos muito grandes? Otimize com TinyPNG

### WhatsApp não abre

- Número deve estar no formato E.164: `5511999999999`
- Sem espaços, traços ou parênteses
- Inclua código do país (55) e DDD

### Layout quebrado

- Verifique se as classes do Tailwind estão corretas
- Rode `npm run build` para verificar warnings

## 📊 Monitoramento

### Vercel Analytics
- Acesse Analytics no dashboard
- Veja Core Web Vitals em tempo real
- Identifique páginas lentas

### Google Search Console (SEO)
1. Adicione propriedade em search.console.google.com
2. Verifique domínio via DNS
3. Submeta sitemap: `https://seu-site.com/sitemap.xml`

### Uptime Monitoring
Serviços gratuitos:
- [UptimeRobot](https://uptimerobot.com) - 50 monitores grátis
- [StatusCake](https://www.statuscake.com)

## 🎉 Deploy Concluído!

Seu site está no ar! Próximos passos:

1. Compartilhe o link nas redes sociais
2. Adicione ao Google Meu Negócio
3. Configure Google Analytics para métricas
4. Monitore mensagens do WhatsApp
5. Colete feedback de pacientes

---

**Em caso de dúvidas, entre em contato com Lucas Antunes:**
WhatsApp: [+55 21 99680-5944](https://wa.me/5521996805944)
