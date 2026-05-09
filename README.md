# Tributech - Site de Gestão Pública
## Guia Completo de Deploy e Configuração

---

## 📋 ANTES DE COMEÇAR

Este projeto é **100% HTML/CSS/JS estático**. Não precisa de Node.js, Python, nada complexo.

**Tempo total de setup**: ~30-45 minutos
**Custo mensal de hosting**: R$ 0 (gratuito)
**Manutenção**: Mínima após configuração

---

## 🚀 PASSO 1: CLONAR OU INICIALIZAR O REPOSITÓRIO

Se você já tem o repo vazio:

```bash
git clone https://github.com/trib2026/tributech.git
cd tributech
```

Se está começando do zero localmente:

```bash
mkdir tributech
cd tributech
git init
git config user.email "leandro.barco@tributech.com.br"
git config user.name "Leandro Barco"
git remote add origin https://github.com/trib2026/tributech.git
```

---

## 📁 PASSO 2: ESTRUTURA DE PASTAS

O projeto tem essa estrutura:

```
tributech/
├── index.html                 # Home principal
├── css/
│   └── global.css            # Design system
├── js/
│   └── analytics.js          # GA4, Clarity, Meta Pixel, LinkedIn
├── assets/
│   ├── icons/                # Ícones SVG
│   └── images/               # Imagens (fotos, logos)
├── blog/                      # Artigos (futuro)
├── README.md                  # Este arquivo
└── .gitignore                 # Arquivos a ignorar
```

---

## 🔧 PASSO 3: CONFIGURAR ANALYTICS

### 3.1 Google Analytics 4 (GA4)

1. Acesse: https://analytics.google.com
2. Crie uma conta (grátis)
3. Copie seu **ID (G-XXXXXXXXXX)**
4. Abra `js/analytics.js`
5. Procure por `G-XXXXXXXXXX` e **substitua por seu ID real**

**Linha a editar:**
```javascript
gtag('config', 'G-XXXXXXXXXX', { // ← AQUI
```

### 3.2 Microsoft Clarity

1. Acesse: https://clarity.microsoft.com
2. Sign up com email Microsoft
3. Crie um novo projeto
4. Copie seu **ID de Clarity**
5. Abra `js/analytics.js`
6. Procure por `SEU_ID_CLARITY` e **substitua por seu ID real**

**Linhas a editar:**
```javascript
t.src = "https://www.clarity.ms/tag/SEU_ID_CLARITY";  // ← AQUI

(function(c, l, a, r, i, t, y) {
  // ...
})(window, document, "clarity", "script", "SEU_ID_CLARITY"); // ← E AQUI
```

### 3.3 Meta Pixel (Facebook)

1. Acesse: https://business.facebook.com/pixels
2. Create a Pixel (grátis)
3. Copie seu **Pixel ID**
4. Abra `js/analytics.js`
5. Procure por `SEU_PIXEL_ID_META` e **substitua**

**Linha a editar:**
```javascript
fbq('init', 'SEU_PIXEL_ID_META'); // ← AQUI
```

### 3.4 LinkedIn Insight Tag

1. Acesse: https://www.linkedin.com/campaignmanager
2. Campaign Manager → Account Assets → Conversion Tags
3. Copie seu **Partner ID** e **Conversion ID**
4. Abra `js/analytics.js`
5. **Substitua dois valores:**

**Linhas a editar:**
```javascript
_linkedin_partner_id = "SEU_PARTNER_ID_LINKEDIN"; // ← AQUI

conversion_id: 'SEU_CONVERSION_ID_LINKEDIN' // ← E AQUI
```

---

## 📧 PASSO 4: CONFIGURAR CAPTURA DE LEADS

O formulário precisa de um **backend para receber as submissões**.

### Opção A: Formspree (Recomendado - Grátis)

1. Acesse: https://formspree.io
2. Sign up
3. Create a New Form
4. Copie seu **Form ID** (exemplo: `f/abc123xyz`)
5. Abra `js/analytics.js`
6. Procure por `SEU_FORMSPREE_ID` e **substitua**

**Linha a editar:**
```javascript
const formspreeEndpoint = 'https://formspree.io/f/SEU_FORMSPREE_ID'; // ← AQUI
```

Pronto! Formulários serão enviados para seu email automaticamente.

### Opção B: Seu Backend Próprio

Se você tem um servidor:
1. Crie um endpoint POST em `/api/leads`
2. O JavaScript enviará dados em JSON
3. Edite a URL em `js/analytics.js`

---

## 🌐 PASSO 5: FAZER PUSH PARA GIT

Adicione todos os arquivos e faça commit:

```bash
git add .
git commit -m "Initial commit: Tributech site com analytics e formulário"
git branch -M main
git push -u origin main
```

Se der erro de autenticação, use **token de acesso GitHub**:
- Gere token em: https://github.com/settings/tokens
- Ao fazer push, use token como senha

---

## 🚀 PASSO 6: DEPLOY (ESCOLHA UMA OPÇÃO)

### Opção A: Vercel (Recomendado - Super fácil)

```bash
# 1. Instale Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Siga as instruções (escolha seu GitHub repo)
# Pronto! Seu site estará vivo em ~2 minutos
```

**URL de exemplo:** `tributech.vercel.app`

### Opção B: Netlify

1. Acesse: https://netlify.com
2. Clique em "New site from Git"
3. Conecte seu GitHub
4. Selecione repo `tributech`
5. Deploy automático!

**URL de exemplo:** `tributech.netlify.app`

### Opção C: GitHub Pages (Grátis, sem domínio)

```bash
git push -u origin main

# Depois, acesse:
# https://github.com/trib2026/tributech/settings/pages
# Source: main branch
# Salve

# Seu site estará em: https://trib2026.github.io/tributech/
```

---

## 🔗 PASSO 7: CONFIGURAR DOMÍNIO PRÓPRIO

Se você tem domínio `tributech.com.br`:

### Vercel + Domínio Customizado

1. Vá para Dashboard Vercel
2. Project Settings → Domains
3. Adicione `tributech.com.br`
4. Copie o **CNAME** (exemplo: `cname.vercel-dns.com`)
5. Acesse seu **DNS provider** (1&1, GoDaddy, etc)
6. Adicione CNAME:
   - Nome: `@` ou deixe vazio
   - Valor: `cname.vercel-dns.com`
7. Aguarde 24-48h para propagação

---

## 📊 PASSO 8: VALIDAR ANALYTICS

Depois de deploy:

### GA4
1. Acesse: https://analytics.google.com
2. Real-Time → Seu site deve aparecer com visitantes

### Clarity
1. Acesse: https://clarity.microsoft.com
2. Session Replay → Videos aparecerão quando houver visitas

### Meta Pixel
1. Acesse: Meta Business Suite → Pixels
2. Testing Tool → Acesse seu site
3. Pixel deve registrar eventos

### Formulário
1. Acesse seu site
2. Preencha o formulário
3. Verifique email do Formspree (ou seu backend)

---

## 🎯 PASSO 9: OTIMIZAÇÕES SEO

Adicione em `index.html` antes de fazer push final:

```html
<!-- robots.txt (crie arquivo na raiz) -->
User-agent: *
Allow: /
Sitemap: https://seu-dominio.com/sitemap.xml
```

```html
<!-- Meta tags personalizadas (já incluídas no index.html, mas valide) -->
<meta name="description" content="Sua descrição">
<meta property="og:image" content="https://seu-dominio.com/image.jpg">
```

---

## 📱 PASSO 10: MONITORAR PERFORMANCE

### Lighthouse (Chrome DevTools)

1. Abra seu site no Chrome
2. Press `F12` → Lighthouse tab
3. Generate report
4. Alvo: Score > 90 em todas áreas

### Core Web Vitals

Verifique em: https://pagespeed.web.dev

---

## 🔄 MANUTENÇÃO CONTÍNUA

### Adicionar Novo Conteúdo

1. Crie novo arquivo `.html` na pasta blog
2. Copie a estrutura de `index.html`
3. Personalize conteúdo
4. Faça push: `git add . && git commit -m "Novo artigo: X" && git push`
5. Deploy automático! (Vercel/Netlify)

### Editar Home

1. Edite `index.html`
2. Faça push
3. Vercel redeploy automaticamente (~30s)

### Mudar Cores

1. Edite `css/global.css` (variáveis `:root`)
2. Faça push
3. Pronto!

---

## 🆘 TROUBLESHOOTING

### "404 Not Found" após deploy

- Vercel: Verifique se `index.html` está na raiz
- GitHub Pages: URL deve ser `https://usuario.github.io/tributech/`

### Analytics não aparece

- GA4: Aguarde 24h para primeira leitura
- Clarity: Verifique se JS carregou (F12 → Console)
- Meta Pixel: Test Tool → deve estar aceso

### Formulário não envia

- Verifique Formspree ID correto em `js/analytics.js`
- Teste com navegador em modo anônimo
- Verifique se email de Formspree está confirmado

---

## 📞 SUPORTE E PRÓXIMOS PASSOS

Quando estiver vivo:

1. **Adicione mais personas**: Crie `para-empresas.html`, etc
2. **Blog com conteúdo**: Publique artigos de SEO
3. **Integre CRM**: Zapier → Salesforce, Hubspot, etc
4. **Campanhas pagas**: LinkedIn Ads, Google Ads, Facebook Ads
5. **Analytics avançado**: Data Studio para dashboards

---

## ✅ CHECKLIST FINAL

- [ ] GA4 configurado
- [ ] Clarity ativo
- [ ] Meta Pixel funcionando
- [ ] LinkedIn Insight Tag instalada
- [ ] Formspree configurado
- [ ] Site deployado em Vercel/Netlify
- [ ] Domínio apontando para site
- [ ] Formulário testado e recebendo dados
- [ ] Analytics mostrando tráfego

---

**Parabéns! Seu site está vivo e rastreando tudo.** 🚀

Próximo passo: Adicionar conteúdo SEO, rodar campanhas de tráfego pago, e iterar baseado em dados.
