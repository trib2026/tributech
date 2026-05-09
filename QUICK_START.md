# ⚡ INSTRUÇÕES RÁPIDAS - PUSH + DEPLOY (30 MINUTOS)

## 1️⃣ FAZER PUSH PARA GITHUB (5 minutos)

### Se usar HTTPS (recomendado para iniciantes):

```bash
cd tributech-site

# Adicionar remote (seu repositório vazio)
git remote add origin https://github.com/trib2026/tributech.git

# Renomear branch para 'main'
git branch -M main

# Fazer push
git push -u origin main
```

**Se pedir senha**: Use seu **Personal Access Token do GitHub**:
1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token (classic)"
3. Dê nome: `tributech-deploy`
4. Marque: `repo` (full control)
5. Copy o token (é a senha)
6. Cole na linha de comando quando pedir

---

## 2️⃣ CONFIGURAR ANALYTICS (10 minutos)

**Abra cada link, pegue o ID e substitua em `js/analytics.js`:**

### Google Analytics 4
- Link: https://analytics.google.com
- Criar conta → Copy seu **G-XXXXXXXX**
- Editar: `js/analytics.js` linha 8
- Procurar: `G-XXXXXXXXXX`
- Substituir: Seu ID real

### Microsoft Clarity
- Link: https://clarity.microsoft.com
- Create Project → Copy seu **ID**
- Editar: `js/analytics.js` linhas 35 e 45
- Procurar: `SEU_ID_CLARITY`
- Substituir: Seu ID real

### Meta Pixel
- Link: https://business.facebook.com/pixels
- Create Pixel → Copy seu **Pixel ID**
- Editar: `js/analytics.js` linha 60
- Procurar: `SEU_PIXEL_ID_META`
- Substituir: Seu Pixel ID

### LinkedIn Insight Tag
- Link: https://www.linkedin.com/campaignmanager
- Account Assets → Conversion Tags → Copy **Partner ID**
- Editar: `js/analytics.js` linhas 78 e 95
- Procurar: `SEU_PARTNER_ID_LINKEDIN` e `SEU_CONVERSION_ID_LINKEDIN`
- Substituir com seus valores

**Fazer commit das mudanças:**
```bash
git add js/analytics.js
git commit -m "Configure analytics IDs"
git push
```

---

## 3️⃣ CONFIGURAR CAPTURA DE LEADS (5 minutos)

### Formspree (Gratuito)
1. Acesse: https://formspree.io
2. Sign up
3. Create Form
4. Copy seu **Form ID** (exemplo: `f/abc123xyz`)
5. Editar: `js/analytics.js` linha 282
6. Procurar: `SEU_FORMSPREE_ID`
7. Substituir: Seu Form ID

```bash
git add js/analytics.js
git commit -m "Configure Formspree for lead capture"
git push
```

---

## 4️⃣ FAZER DEPLOY (10 minutos)

### Opção A: Vercel (Mais fácil)

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Perguntas:
#    - "Set up and deploy?" → Y
#    - "Which scope?" → seu GitHub user
#    - "Found existing git repo. Link to it?" → Y
#    - "Link to existing Project?" → N (criar novo)
#    - "Project name?" → tributech
#    - "Production?" → Yes

# Pronto! Seu site está vivo!
# URL: tribunech.vercel.app
```

### Opção B: Netlify (Também muito fácil)

1. Acesse: https://netlify.com
2. Sign up com GitHub
3. "New site from Git"
4. Selecione seu repo `tributech`
5. Deploy automático!
6. URL: `seu-projeto.netlify.app`

### Opção C: GitHub Pages (Grátis, sem "npm install")

1. Acesse: https://github.com/trib2026/tributech/settings/pages
2. "Source" → Branch: `main` → Save
3. Aguarde 2-3 minutos
4. URL: `trib2026.github.io/tributech`

---

## 5️⃣ VALIDAR TUDO ESTÁ FUNCIONANDO

Depois de fazer deploy:

### Verificar se site está vivo
```
Acesse sua URL (exemplo: tributech.vercel.app)
Deve aparecer a página home com 3 seções (Prefeitos, Secretários, Servidores)
```

### Testar formulário
```
1. Role para baixo até "Solicitar Demonstração"
2. Preencha o formulário
3. Clique em "Enviar Solicitação"
4. Deve aparecer mensagem: "✓ Solicitação enviada com sucesso"
5. Verifique seu email (deve chegar no Formspree)
```

### Verificar Analytics
```
GA4: https://analytics.google.com → Real-Time → Deve mostrar 1 visitante
Clarity: https://clarity.microsoft.com → Deve mostrar sua sessão
```

---

## 🎯 CHECKLIST FINAL

- [ ] Repositório criado em GitHub
- [ ] Arquivo com push feito (`git push`)
- [ ] GA4 ID configurado
- [ ] Clarity ID configurado
- [ ] Meta Pixel ID configurado
- [ ] LinkedIn IDs configurados
- [ ] Formspree Form ID configurado
- [ ] Site deployado (Vercel/Netlify)
- [ ] Formulário testado
- [ ] Você recebeu email do teste

---

## 💬 PRÓXIMOS PASSOS

1. **Adicionar mais conteúdo**: Crie artigos em `/blog`
2. **Campanhas pagas**: LinkedIn Ads, Google Ads
3. **Integrar CRM**: Zapier → Salesforce/Hubspot
4. **Monitorar dados**: GA4 Dashboard

---

## 🆘 DÚVIDAS?

- **Git push não funciona**: Use Personal Access Token (veja seção 1)
- **Analytics não mostra**: Aguarde 24h, depois verifique IDs
- **Formulário não envia**: Confirme email no Formspree
- **Site lento**: Rode Lighthouse (DevTools → F12)

**Você consegue!** Tudo é automatizado após deploy. 🚀
