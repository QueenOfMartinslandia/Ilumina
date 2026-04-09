# 💡 Ilumina+ | Gestão Inteligente de Iluminação Urbana

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-4.1-38bdf8.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Protótipo funcional completo de aplicativo mobile e dashboard desktop para gestão colaborativa de iluminação pública**

[Ver Demo](#) • [Documentação](./PROTÓTIPO_COMPLETO.md) • [Guia de Uso](./GUIA_DE_USO.md)

</div>

---

## 📱 Sobre o Projeto

**Ilumina+** é uma solução GovTech que conecta cidadãos e gestores públicos para resolver problemas de iluminação urbana de forma rápida, transparente e gamificada.

### 🎯 Problema
- Falta de canais eficientes para reportar problemas de iluminação
- Gestão reativa ao invés de proativa
- Baixo engajamento cidadão
- Falta de transparência no processo

### 💡 Solução
- **App Mobile**: Cidadãos relatam problemas com fotos e localização
- **Dashboard Desktop**: Gestores monitoram e controlam postes remotamente
- **Gamificação**: Sistema de ranking e badges para engajar usuários
- **Transparência**: Acompanhamento em tempo real via protocolo

---

## ✨ Funcionalidades

### 👥 Para Cidadãos
- ✅ Autenticação com gov.br e Google
- ✅ Mapa interativo estilo Google Maps
- ✅ Relatar problemas com foto e localização
- ✅ Acompanhar status via protocolo
- ✅ Sistema de notificações
- ✅ Ranking da comunidade
- ✅ Badges de gamificação
- ✅ Histórico de relatos

### 🏛️ Para Gestores Públicos
- ✅ Dashboard com estatísticas em tempo real
- ✅ Mapa de calor de problemas
- ✅ Controle remoto de postes
- ✅ Gráficos e relatórios
- ✅ Filtros por região e urgência
- ✅ Sistema de priorização

---

## 🚀 Tecnologias

### Frontend
- **React 18.3** - Biblioteca UI
- **TypeScript 5.7** - Tipagem estática
- **React Router 7.13** - Roteamento
- **Motion 12.23** - Animações (Framer Motion)
- **Tailwind CSS 4.1** - Estilização utilitária
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Biblioteca de ícones (400+)

### Build & Dev Tools
- **Vite 6.3** - Build tool ultra-rápido
- **pnpm** - Gerenciador de pacotes eficiente
- **PostCSS** - Processamento de CSS
- **TypeScript ESLint** - Linting

---

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado) ou npm

### Instalação Local
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/ilumina-plus.git
cd ilumina-plus

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm run dev

# Acesse http://localhost:5173
```

### Build para Produção
```bash
# Gerar build otimizado
pnpm run build

# Visualizar build localmente
pnpm run preview
```

---

## 📂 Estrutura do Projeto

```
ilumina-plus/
├── src/
│   ├── app/
│   │   ├── components/       # Componentes reutilizáveis
│   │   │   ├── ui/          # shadcn/ui components
│   │   │   ├── SearchOverlay.tsx
│   │   │   ├── ReportDetailsSheet.tsx
│   │   │   └── PhotoPickerSheet.tsx
│   │   │
│   │   ├── pages/           # Páginas/Rotas
│   │   │   ├── Splash.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── CitizenMap.tsx
│   │   │   ├── ReportForm.tsx
│   │   │   ├── Ranking.tsx
│   │   │   ├── Notifications.tsx
│   │   │   └── ...
│   │   │
│   │   ├── routes.tsx       # Configuração de rotas
│   │   └── App.tsx          # Componente raiz
│   │
│   └── styles/              # Estilos globais
│       ├── tailwind.css
│       ├── theme.css        # Design tokens
│       └── utilities.css    # Classes customizadas
│
├── PROTÓTIPO_COMPLETO.md    # Documentação completa
├── GUIA_DE_USO.md           # Manual do usuário
├── ESPECIFICACOES_TECNICAS.md  # Specs técnicas
└── README.md                # Este arquivo
```

---

## 🎨 Design System

### Paleta de Cores
| Cor | Hex | Uso |
|-----|-----|-----|
| **Azul Urbano** | `#1E40AF` | Primária, botões, links |
| **Amarelo Elétrico** | `#FCD34D` | Secundária, CTAs, destaque |
| **Verde Sucesso** | `#10B981` | Status resolvido, sucesso |
| **Vermelho Alerta** | `#EF4444` | Urgente, erro, sair |
| **Cinza Escuro** | `#1F2937` | Texto, fundo do mapa |
| **Cinza Claro** | `#F3F4F6` | Fundos, desabilitado |

### Tipografia
- **Família**: System UI (San Francisco no iOS, Roboto no Android)
- **Tamanhos**: xs (12px), sm (14px), base (16px), lg (18px), xl (20px), 2xl (24px)
- **Pesos**: Normal (400), Medium (500), Bold (700)

### Sombras
```css
soft: 0 2px 8px rgba(0, 0, 0, 0.06)
soft-lg: 0 4px 12px rgba(0, 0, 0, 0.08)
soft-xl: 0 8px 24px rgba(0, 0, 0, 0.10)
```

### Espaçamentos
- **Grid**: 4px base (Tailwind padrão)
- **Margens laterais**: 16px (mobile) / 24px (tablet+)
- **Gap entre cards**: 12px
- **Padding interno**: 16-24px

---

## 📱 Screenshots

### Mobile (Cidadão)
<div style="display: flex; gap: 16px; flex-wrap: wrap;">

| Login | Mapa | Relatos | Perfil |
|-------|------|---------|--------|
| ![Login](docs/screenshots/login.png) | ![Mapa](docs/screenshots/mapa.png) | ![Relatos](docs/screenshots/relatos.png) | ![Perfil](docs/screenshots/perfil.png) |

</div>

### Desktop (Gestor)
<div style="display: flex; gap: 16px;">

| Dashboard | Controle Remoto |
|-----------|-----------------|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Controle](docs/screenshots/controle.png) |

</div>

---

## 🎯 Fluxo do Usuário

### Cidadão
```mermaid
graph LR
    A[Splash] --> B[Login]
    B --> C{Autenticação}
    C -->|gov.br/Google| D[Mapa]
    D --> E[Ver Relatos]
    D --> F[Novo Relato]
    F --> G[Confirmação]
    D --> H[Perfil]
    H --> I[Ranking]
    H --> J[Notificações]
```

### Gestor
```mermaid
graph LR
    A[Login] --> B[Dashboard]
    B --> C[Análise de Dados]
    B --> D[Controle Remoto]
    D --> E[Gerenciar Postes]
```

---

## 🧪 Testes

### Rodar Testes (Futuro)
```bash
# Unit tests
pnpm run test

# E2E tests
pnpm run test:e2e

# Coverage
pnpm run test:coverage
```

### Checklist Manual
- [x] Navegação entre todas as telas
- [x] Animações funcionando suavemente
- [x] Responsividade mobile
- [x] Overlays e bottom sheets
- [x] Filtros de relatos
- [x] Ranking e notificações
- [x] Formulário de relato completo

---

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy para produção
vercel --prod
```

### Netlify
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

### Padrões de Código
- **TypeScript**: Use tipos explícitos
- **Componentes**: Functional components + hooks
- **Naming**: camelCase para variáveis, PascalCase para componentes
- **CSS**: Tailwind classes, evite CSS inline
- **Commits**: Conventional Commits (feat:, fix:, docs:, etc.)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👥 Equipe

### Desenvolvido por:
- **Maria Silva** - Product Owner & UI/UX Designer
- **[Seu Nome]** - Full Stack Developer
- **João Santos** - Backend Developer
- **Ana Costa** - QA Engineer

---

## 📞 Contato

- **Email**: contato@iluminamais.com.br
- **Website**: https://iluminamais.com.br
- **GitHub**: https://github.com/ilumina-plus
- **LinkedIn**: https://linkedin.com/company/ilumina-plus

---

## 🙏 Agradecimentos

- **Prefeitura de São Paulo** - Apoio institucional
- **Google** - Integração OAuth
- **gov.br** - Plataforma de autenticação
- **Unsplash** - Imagens de qualidade
- **Comunidade Open Source** - Bibliotecas incríveis

---

## 📚 Documentação Adicional

- [📖 Documentação Completa](./PROTÓTIPO_COMPLETO.md)
- [📱 Guia de Uso](./GUIA_DE_USO.md)
- [🔧 Especificações Técnicas](./ESPECIFICACOES_TECNICAS.md)
- [📝 Changelog](./CHANGELOG.md)

---

## 🎉 Status do Projeto

```
███████████████████████████████████████████████ 100%
```

**✅ Protótipo completo e pronto para apresentação!**

### Próximos Passos
- [ ] Integração com backend (Supabase)
- [ ] Autenticação real com gov.br
- [ ] Geolocalização com Google Maps API
- [ ] Notificações push
- [ ] PWA (instalável)
- [ ] Versão iOS/Android nativa
- [ ] Sistema de chat com prefeitura
- [ ] Relatórios em PDF
- [ ] Dashboard analytics avançado
- [ ] Machine Learning para predição

---

<div align="center">

**Desenvolvido com 💛 para tornar as cidades mais iluminadas e seguras**

[⬆ Voltar ao topo](#-ilumina--gestão-inteligente-de-iluminação-urbana)

</div>
