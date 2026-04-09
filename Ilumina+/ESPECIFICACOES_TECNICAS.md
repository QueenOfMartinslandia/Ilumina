# 📐 ESPECIFICAÇÕES TÉCNICAS - ILUMINA+

## 🏗️ ARQUITETURA DO PROJETO

### Estrutura de Diretórios
```
src/
├── app/
│   ├── components/         # Componentes customizados
│   │   ├── ui/            # Componentes shadcn/ui
│   │   ├── figma/         # Componentes do Figma
│   │   ├── SearchOverlay.tsx
│   │   ├── ReportDetailsSheet.tsx
│   │   └── PhotoPickerSheet.tsx
│   │
│   ├── pages/             # Páginas/Rotas
│   │   ├── Splash.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── CitizenMap.tsx
│   │   ├── ReportForm.tsx
│   │   ├── ReportConfirmation.tsx
│   │   ├── EditProfile.tsx
│   │   ├── Ranking.tsx
│   │   ├── Notifications.tsx
│   │   ├── ManagerDashboard.tsx
│   │   └── ManagerControl.tsx
│   │
│   ├── routes.tsx         # Configuração de rotas
│   └── App.tsx            # Componente raiz
│
├── styles/                # Estilos globais
│   ├── tailwind.css
│   ├── theme.css          # Design tokens
│   ├── utilities.css      # Classes utilitárias
│   ├── fonts.css
│   └── index.css
│
└── __figma__entrypoint__.ts  # Gerado automaticamente
```

---

## 🎨 DESIGN TOKENS (theme.css)

### Cores Primárias
```css
:root {
  /* Ilumina+ Brand Colors */
  --urban-blue: #1E40AF;       /* Azul Urbano */
  --electric-yellow: #FCD34D;  /* Amarelo Elétrico */
  --alert-red: #EF4444;        /* Vermelho de Alerta */
  --success-green: #10B981;    /* Verde de Sucesso */
  --dark-gray: #1F2937;        /* Cinza Escuro */
  --light-gray: #F3F4F6;       /* Cinza Claro */

  /* Sistema de Sombras Suaves */
  --shadow-soft: 0 2px 8px rgba(0, 0, 0, 0.06);
  --shadow-soft-lg: 0 4px 12px rgba(0, 0, 0, 0.08);
  --shadow-soft-xl: 0 8px 24px rgba(0, 0, 0, 0.10);

  /* Border Radius */
  --radius: 0.625rem;  /* 10px */
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}
```

### Tipografia
```css
h1 { font-size: var(--text-2xl); font-weight: 500; line-height: 1.5; }
h2 { font-size: var(--text-xl); font-weight: 500; line-height: 1.5; }
h3 { font-size: var(--text-lg); font-weight: 500; line-height: 1.5; }
h4 { font-size: var(--text-base); font-weight: 500; line-height: 1.5; }
```

### Espaçamentos
- **Margens laterais**: 16px (p-4) ou 24px (p-6)
- **Gap entre cards**: 12px (gap-3)
- **Padding interno cards**: 16-24px

---

## 🔧 TECNOLOGIAS E VERSÕES

### Core
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "typescript": "^5.7.2"
}
```

### Roteamento
```json
{
  "react-router": "^7.13.5"
}
```

### Animações
```json
{
  "motion": "^12.23.0"  // Framer Motion
}
```

### Estilização
```json
{
  "tailwindcss": "^4.1.7",
  "@tailwindcss/forms": "^0.5.10"
}
```

### UI Components
```json
{
  "@radix-ui/react-*": "^1.x.x",  // 30+ componentes
  "lucide-react": "^0.468.0"      // 400+ ícones
}
```

### Build Tool
```json
{
  "vite": "^6.3.4"
}
```

### Package Manager
```bash
pnpm v10.17.1
```

---

## 🎭 COMPONENTES PRINCIPAIS

### 1. SearchOverlay.tsx
**Propósito:** Overlay fullscreen de pesquisa com teclado iOS simulado

**Props:**
```typescript
interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectLocation: (location: string) => void;
}
```

**Recursos:**
- AnimatePresence do Motion
- Backdrop escuro (bg-black/50)
- Teclado iOS grid (3 linhas de teclas)
- Lista de buscas recentes
- Lista de locais sugeridos
- Transição spring (damping: 30, stiffness: 300)

---

### 2. ReportDetailsSheet.tsx
**Propósito:** Bottom sheet arrastável com detalhes do relato

**Props:**
```typescript
interface ReportDetailsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  report: {
    id: number;
    address: string;
    type: string;
    typeLabel: string;
    status: string;
    statusLabel: string;
    date: string;
    image: string;
    protocol?: string;
  } | null;
}
```

**Recursos:**
- Drag to close (offset.y > 100 ou velocity.y > 500)
- Timeline de 4 estados
- Foto ampliada (h-64)
- Protocolo destacado
- Animação spring

---

### 3. PhotoPickerSheet.tsx
**Propósito:** Bottom sheet para escolher método de foto

**Props:**
```typescript
interface PhotoPickerSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectOption: (option: "camera" | "gallery") => void;
}
```

**Recursos:**
- 2 opções com ícones grandes
- Botão cancelar
- Transição spring
- Design iOS/Android nativo

---

## 🧩 ESTRUTURA DE DADOS

### Tipo: UserReport
```typescript
interface UserReport {
  id: number;
  address: string;
  type: "dark" | "broken" | "daylight";
  typeLabel: string;
  status: "pending" | "resolved" | "analyzing" | "onway";
  statusLabel: string;
  date: string;
  protocol: string;
  image: string;
}
```

### Tipo: Notification
```typescript
interface Notification {
  id: number;
  type: "resolved" | "onway" | "analyzing" | "message";
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
  title: string;
  message: string;
  time: string;
  protocol: string;
}
```

### Tipo: RankingUser
```typescript
interface RankingUser {
  position: number;
  name: string;
  reports: number;
  avatar: string;
  badge?: "crown" | "medal";
  isCurrentUser?: boolean;
}
```

---

## 🎬 ANIMAÇÕES (Motion)

### Variants Padrão
```typescript
// Fade In
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.6 }}

// Slide Up
initial={{ y: 20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.5, delay: 0.2 }}

// Scale
initial={{ scale: 0.8, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
transition={{ duration: 0.5 }}

// Stagger (lista)
transition={{ delay: index * 0.05 }}
```

### Interações
```typescript
// Hover
whileHover={{ scale: 1.05 }}

// Tap
whileTap={{ scale: 0.95 }}

// Drag
drag="y"
dragConstraints={{ top: 0, bottom: 0 }}
dragElastic={{ top: 0, bottom: 0.5 }}
onDragEnd={(e, { offset, velocity }) => {
  if (offset.y > 100 || velocity.y > 500) {
    onClose();
  }
}}
```

---

## 🚦 ROTAS (React Router)

### Configuração (routes.tsx)
```typescript
export const router = createBrowserRouter([
  { path: "/", Component: Splash },
  { path: "/login", Component: Login },
  { path: "/cadastro", Component: Register },
  { path: "/mapa", Component: CitizenMap },
  { path: "/relatar", Component: ReportForm },
  { path: "/confirmacao", Component: ReportConfirmation },
  { path: "/perfil/editar", Component: EditProfile },
  { path: "/ranking", Component: Ranking },
  { path: "/notificacoes", Component: Notifications },
  { path: "/gestor", Component: ManagerDashboard },
  { path: "/gestor/controle", Component: ManagerControl },
]);
```

### Navegação Programática
```typescript
const navigate = useNavigate();

// Navegar para rota
navigate("/mapa");

// Voltar
navigate(-1);

// Com state
navigate("/confirmacao", { state: { protocol: "ILU-2026-001534" } });
```

---

## 🎨 CLASSES UTILITÁRIAS CUSTOMIZADAS

### Sombras Suaves (utilities.css)
```css
.shadow-soft { box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06); }
.shadow-soft-lg { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); }
.shadow-soft-xl { box-shadow: 0 8px 24px rgba(0, 0, 0, 0.10); }
```

### Safe Area
```css
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom, 0);
}
```

### Transições Suaves
```css
.transition-smooth {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Backdrop Blur
```css
.backdrop-blur-soft {
  backdrop-filter: blur(8px);
}
```

---

## 📱 RESPONSIVIDADE

### Breakpoints (Tailwind)
```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Desktop grande */
2xl: 1536px /* Desktop extra grande */
```

### Estratégia Mobile-First
```jsx
// Todas as classes aplicam primeiro no mobile
<div className="p-4 md:p-6 lg:p-8">
  // padding aumenta conforme tela cresce
</div>
```

### Container Centralizado
```jsx
<div className="max-w-2xl mx-auto">
  // Conteúdo centralizado, max 672px
</div>
```

---

## 🔐 AUTENTICAÇÃO (Simulada)

### Fluxo
1. Usuário clica em "Entrar" ou botões sociais
2. Formulário valida campos (required, minLength)
3. `handleLogin(e)` previne default
4. `navigate("/mapa")` redireciona

### Dados Mock
```typescript
const formData = {
  email: "maria.silva@email.com",
  password: "123456"
};
```

### Validações
- Email: `type="email"` + `required`
- Senha: `minLength={6}` + `required`
- Confirmar Senha: comparação manual

---

## 🗺️ MAPA SIMULADO

### Estrutura
```jsx
<div className="absolute inset-0 bg-[#1F2937]">
  {/* Grid pattern */}
  <svg>
    <pattern id="grid" width="40" height="40">
      <path stroke="#fff" strokeWidth="0.5" />
    </pattern>
    <rect fill="url(#grid)" />
  </svg>

  {/* Ruas SVG */}
  <svg>
    <line x1="10%" y1="30%" x2="90%" y2="30%" />
    {/* ... mais linhas */}
  </svg>

  {/* Pins de relatos */}
  <div className="absolute top-[35%] left-[40%]">
    <div className="w-6 h-6 bg-[#FCD34D] rounded-full" />
  </div>

  {/* Ponto do usuário */}
  <div className="absolute top-[50%] left-[50%]">
    <div className="bg-[#1E40AF] rounded-full animate-ping" />
    <div className="bg-[#1E40AF] rounded-full border-white" />
  </div>
</div>
```

### Animações CSS
```css
@keyframes ping {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.5); opacity: 0; }
}

.animate-ping {
  animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}
```

---

## 📊 ESTADO DO COMPONENTE CitizenMap

### State Hooks
```typescript
const [activeTab, setActiveTab] = useState<"map" | "reports" | "profile">("map");
const [isSearchOpen, setIsSearchOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");
const [selectedReport, setSelectedReport] = useState<Report | null>(null);
const [isPhotoPickerOpen, setIsPhotoPickerOpen] = useState(false);
const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "resolved">("all");
```

### Funções de Renderização
```typescript
const renderContent = () => {
  if (activeTab === "reports") return renderReportsTab();
  if (activeTab === "profile") return renderProfileTab();
  return renderMapTab();
};
```

---

## 🎯 OTIMIZAÇÕES

### Performance
- **Lazy loading** de imagens (ImageWithFallback)
- **Animações GPU** (transform, opacity)
- **Debounce** em pesquisas (não implementado, mas recomendado)
- **Virtualização** de listas (não necessário para listas pequenas)

### Bundle Size
- Tree-shaking automático (Vite + ES modules)
- Importações específicas de ícones: `import { Icon } from "lucide-react"`
- CSS otimizado com Tailwind purge

### Acessibilidade
- Contraste adequado (WCAG AA)
- Ícones com labels semânticos
- Foco visível em botões
- Navegação por teclado (Tab)

---

## 🧪 TESTES (Recomendações)

### Unit Tests (Vitest)
```typescript
describe("SearchOverlay", () => {
  it("should open when isOpen is true", () => {
    // ...
  });
});
```

### E2E Tests (Playwright)
```typescript
test("complete report flow", async ({ page }) => {
  await page.goto("/mapa");
  await page.click('[aria-label="Novo relato"]');
  // ...
});
```

---

## 📦 BUILD E DEPLOY

### Desenvolvimento
```bash
pnpm install
pnpm run dev
# Acesse http://localhost:5173
```

### Produção
```bash
pnpm run build
pnpm run preview
```

### Deploy (Recomendações)
- **Vercel**: Zero config, auto deploy
- **Netlify**: Drag & drop, HTTPS grátis
- **Cloudflare Pages**: Edge network, rápido

### Variáveis de Ambiente
```env
VITE_API_URL=https://api.iluminamais.com
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx
```

---

## 🔮 INTEGRAÇÕES FUTURAS

### Backend (Supabase)
```typescript
// Auth
const { data, error } = await supabase.auth.signInWithOAuth({
  provider: 'google'
});

// Database
const { data: reports } = await supabase
  .from('reports')
  .select('*')
  .eq('user_id', user.id);

// Storage
const { data: photo } = await supabase
  .storage
  .from('photos')
  .upload(`${reportId}.jpg`, file);
```

### Geolocalização
```typescript
navigator.geolocation.getCurrentPosition(
  (position) => {
    const { latitude, longitude } = position.coords;
    // Atualizar mapa
  }
);
```

### Notificações Push
```typescript
// Service Worker
self.addEventListener('push', (event) => {
  const data = event.data.json();
  self.registration.showNotification(data.title, {
    body: data.message,
    icon: '/icon.png'
  });
});
```

---

## 📚 DOCUMENTAÇÃO ADICIONAL

### Arquivos Criados:
- ✅ `PROTÓTIPO_COMPLETO.md` - Documentação completa
- ✅ `GUIA_DE_USO.md` - Manual do usuário
- ✅ `ATUALIZACAO_COMPLETA.md` - Log de mudanças
- ✅ `ESPECIFICACOES_TECNICAS.md` - Este arquivo

### Links Úteis:
- **React**: https://react.dev
- **React Router**: https://reactrouter.com
- **Motion**: https://motion.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Radix UI**: https://radix-ui.com
- **Lucide Icons**: https://lucide.dev

---

**Desenvolvido com 💙 para o Ilumina+ | 2026**
