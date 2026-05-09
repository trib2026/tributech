#!/bin/bash

# TRIBUTECH - Setup Automatizado
# Execute: bash setup.sh

echo "🚀 TRIBUTECH SETUP AUTOMATIZADO"
echo "================================"
echo ""

# Cores para terminal
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Verificar Git
echo -e "${YELLOW}[1/4] Verificando Git...${NC}"
if ! command -v git &> /dev/null; then
    echo "❌ Git não instalado. Instale em: https://git-scm.com"
    exit 1
fi
echo -e "${GREEN}✓ Git instalado${NC}"

# 2. Configurar Git
echo -e "${YELLOW}[2/4] Configurando Git...${NC}"
git config user.email "leandro.barco@tributech.com.br"
git config user.name "Leandro Barco"
echo -e "${GREEN}✓ Git configurado${NC}"

# 3. Informar sobre analytics
echo ""
echo -e "${YELLOW}[3/4] Próximos passos - Analytics IDs${NC}"
echo "Você precisa obter e configurar:"
echo ""
echo "  1. Google Analytics 4 (GA4)"
echo "     → https://analytics.google.com"
echo "     → Copie seu ID (G-XXXXXXXX)"
echo "     → Edite js/analytics.js linha 8"
echo ""
echo "  2. Microsoft Clarity"
echo "     → https://clarity.microsoft.com"
echo "     → Copie seu ID"
echo "     → Edite js/analytics.js linhas 35 e 45"
echo ""
echo "  3. Meta Pixel"
echo "     → https://business.facebook.com/pixels"
echo "     → Copie seu Pixel ID"
echo "     → Edite js/analytics.js linha 60"
echo ""
echo "  4. Formspree (para formulário)"
echo "     → https://formspree.io"
echo "     → Crie formulário"
echo "     → Copie Form ID"
echo "     → Edite js/analytics.js linha 282"
echo ""

# 4. Git Remote
echo -e "${YELLOW}[4/4] Configurando Git Remote...${NC}"
git remote remove origin 2>/dev/null
git remote add origin https://github.com/trib2026/tributech.git
git branch -M main

echo ""
echo -e "${GREEN}✓ Setup concluído!${NC}"
echo ""
echo "Próximos passos:"
echo "  1. Edite js/analytics.js com seus IDs"
echo "  2. Execute: git add . && git commit -m 'Configure analytics' && git push"
echo "  3. Deploy com Vercel: npm install -g vercel && vercel"
echo ""
echo "Documentação: QUICK_START.md"
echo ""
