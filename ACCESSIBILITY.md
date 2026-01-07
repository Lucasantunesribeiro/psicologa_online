# ♿ Checklist de Acessibilidade

Este site foi desenvolvido com acessibilidade em mente. Aqui está um guia dos recursos implementados e como testá-los.

## ✅ Recursos Implementados

### Navegação por Teclado
- **Tab**: Navega entre elementos interativos
- **Enter/Space**: Ativa botões e links
- **Escape**: Fecha modais (se implementado no futuro)

Todos os elementos focáveis têm `focus-visible:ring` para indicação clara de foco.

### Semântica HTML
- Tags semânticas corretas: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Hierarquia de headings (h1 → h6) lógica e sequencial
- Landmarks ARIA: `<nav aria-label="Navegação principal">`

### ARIA Labels
- Botões com ícones têm `aria-label` descritivo
- Ícones decorativos marcados com `aria-hidden="true"`
- Links externos com informações adequadas

### Contraste de Cores
Todas as combinações de cores seguem WCAG AA:
- Texto normal: mínimo 4.5:1
- Texto grande: mínimo 3:1
- Elementos interativos: foco visível

Teste com: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Imagens
- Todas as imagens têm `alt` descritivo
- Imagens decorativas podem ter `alt=""` ou `aria-hidden`
- Uso de `next/image` com width/height para evitar CLS

### Formulários
- Labels associados aos inputs (`htmlFor` + `id`)
- Mensagens de erro claras
- Estados de validação acessíveis
- Placeholders não substituem labels

### Responsividade
- Mobile-first design
- Touch targets ≥ 44x44px
- Texto responsivo (rem/em)
- Sem scroll horizontal

## 🧪 Como Testar

### 1. Navegação por Teclado
```
1. Pressione Tab repetidamente
2. Verifique se o foco é visível em todos os elementos
3. Confirme que a ordem de tabulação faz sentido
4. Teste Enter/Space em botões e links
```

### 2. Leitor de Tela
**NVDA (Windows - gratuito):**
```
1. Baixe em nvaccess.org
2. Inicie o NVDA
3. Navegue pelo site com Tab e setas
4. Ouça as descrições
```

**VoiceOver (macOS - built-in):**
```
1. Cmd + F5 para ativar
2. Control + Option + setas para navegar
3. Verifique anúncios e descrições
```

### 3. Ferramentas Automatizadas

**Lighthouse (Chrome DevTools):**
```bash
1. F12 → Lighthouse
2. Selecione "Accessibility"
3. Run audit
4. Meta: 90+ score
```

**axe DevTools (extensão browser):**
```
1. Instale extensão axe DevTools
2. Abra DevTools → axe
3. Scan all page
4. Corrija issues encontrados
```

**WAVE (extensão browser):**
```
1. Instale WAVE extension
2. Clique no ícone WAVE
3. Revise erros e alertas
```

### 4. Teste de Zoom
```
1. Ctrl/Cmd + "+" até 200%
2. Verifique se não há scroll horizontal
3. Confirme que o texto é legível
4. Teste com 400% (WCAG AAA)
```

### 5. Teste de Cores
**Modo daltônico (Chrome):**
```
1. DevTools → Rendering
2. Emulate vision deficiencies
3. Teste Protanopia, Deuteranopia, Tritanopia
```

**Grayscale:**
```
1. DevTools → Rendering
2. Emulate vision deficiencies → Achromatopsia
3. Verifique se a informação não depende apenas de cor
```

## 🎯 Metas de Performance (Web Vitals)

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1
- **FCP** (First Contentful Paint): < 1.8s
- **TTI** (Time to Interactive): < 3.8s

Teste com: [PageSpeed Insights](https://pagespeed.web.dev/)

## 📋 Checklist Pré-Deploy

- [ ] Teste navegação completa apenas com teclado
- [ ] Rode Lighthouse e corrija issues críticos
- [ ] Teste com leitor de tela (pelo menos 1 página)
- [ ] Verifique contraste de todas as cores customizadas
- [ ] Teste zoom em 200% e 400%
- [ ] Valide HTML (validator.w3.org)
- [ ] Teste em mobile real (não só emulador)
- [ ] Verifique que todos os formulários têm labels
- [ ] Confirme que imagens têm alt apropriado
- [ ] Teste link de "Pular para conteúdo" (se implementado)

## 🔧 Melhorias Futuras Sugeridas

1. **Skip Navigation Link**: Link "Pular para conteúdo principal" no topo
2. **Live Regions**: Para notificações dinâmicas (toast, alerts)
3. **Modo de Alto Contraste**: Suporte a prefers-contrast
4. **Redução de Movimento**: Suporte a prefers-reduced-motion
5. **Dark Mode**: Implementar tema escuro acessível
6. **Tamanho de Fonte Ajustável**: Controle de tamanho pelo usuário

## 📚 Recursos Úteis

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)
- [WebAIM Resources](https://webaim.org/resources/)
- [Inclusive Components](https://inclusive-components.design/)

## 🆘 Problemas Conhecidos

Nenhum conhecido. Se encontrar algum, reporte via issues.

---

**Acessibilidade é um processo contínuo, não um destino.**
