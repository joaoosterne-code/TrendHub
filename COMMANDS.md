# 📋 Comandos Úteis - TrendHub

## 🚀 Desenvolvimento

### Instalar dependências
\`\`\`bash
npm install
\`\`\`

### Iniciar servidor de desenvolvimento
\`\`\`bash
npm run dev
\`\`\`
Acesse: http://localhost:5173

### Build para produção
\`\`\`bash
npm run build
\`\`\`

### Preview do build
\`\`\`bash
npm run preview
\`\`\`

---

## 📦 Dependências Instaladas

### Core
- `react` - Biblioteca UI
- `react-dom` - React DOM
- `react-router-dom` - Roteamento

### Backend/Data
- `@supabase/supabase-js` - Cliente Supabase
- `@tanstack/react-query` - Data fetching e cache
- `@tanstack/react-query-devtools` - DevTools para React Query

### State Management
- `zustand` - State management global

### Forms & Validation
- `react-hook-form` - Formulários
- `@hookform/resolvers` - Resolvers para validação
- `zod` - Schema validation

### UI/UX
- `lucide-react` - Ícones
- `date-fns` - Manipulação de datas
- `tailwindcss` - CSS Framework
- `clsx` - Utility para classes condicionais
- `tailwind-merge` - Merge de classes Tailwind

---

## 🗂️ Estrutura de Arquivos Criada

\`\`\`
src/
├── components/
│   ├── auth/
│   │   ├── AuthProvider.tsx        # Provider de autenticação
│   │   ├── LoginForm.tsx           # Formulário de login
│   │   └── SignupForm.tsx          # Formulário de cadastro
│   ├── layout/
│   │   ├── Layout.tsx              # Layout principal
│   │   └── Navbar.tsx              # Barra de navegação
│   └── ui/
│       ├── Button.tsx              # Componente de botão
│       ├── Card.tsx                # Componente de card
│       └── Input.tsx               # Componente de input
├── hooks/
│   └── useAuth.ts                  # Hook de autenticação
├── lib/
│   ├── queryClient.ts              # Configuração React Query
│   └── supabase.ts                 # Configuração Supabase
├── pages/
│   ├── AuthPage.tsx                # Página de login/cadastro
│   ├── HomePage.tsx                # Página inicial
│   ├── ExplorePage.tsx             # Página de exploração
│   ├── CreatePage.tsx              # Página de criação
│   ├── MessagesPage.tsx            # Página de mensagens
│   └── ProfilePage.tsx             # Página de perfil
├── store/
│   ├── authStore.ts                # Store de autenticação
│   └── themeStore.ts               # Store de tema
├── types/
│   └── database.types.ts           # Tipos do banco de dados
├── utils/
│   └── cn.ts                       # Utility para merge de classes
├── App.tsx                         # Componente raiz
├── main.tsx                        # Entry point
├── index.css                       # Estilos globais
└── vite-env.d.ts                   # Types do Vite
\`\`\`

---

## 🎨 Classes CSS Customizadas

### Gradientes
\`\`\`html
<div class="gradient-primary">   <!-- Ciano -> Azul -->
<div class="gradient-accent">    <!-- Violeta -> Rosa -->
\`\`\`

### Botões
\`\`\`html
<button class="btn-primary">     <!-- Botão primário (ciano) -->
<button class="btn-secondary">   <!-- Botão secundário (azul) -->
<button class="btn-accent">      <!-- Botão destaque (violeta) -->
\`\`\`

### Cards
\`\`\`html
<div class="card-glass">          <!-- Card com efeito glassmorphism -->
\`\`\`

---

## 🔧 Git - Sugestões de Commits

### Primeiro Commit
\`\`\`bash
git init
git add .
git commit -m "Initial commit: Setup TrendHub com React + Supabase"
\`\`\`

### Estrutura de Branches Sugerida
\`\`\`bash
main              # Branch de produção
├── develop       # Branch de desenvolvimento
├── feature/*     # Features novas
├── fix/*         # Correções de bugs
└── hotfix/*      # Correções urgentes
\`\`\`

### Exemplos de Commits
\`\`\`bash
# Features
git commit -m "Add: Sistema de notificações em tempo real"
git commit -m "Add: Upload de vídeos no Supabase Storage"

# Fixes
git commit -m "Fix: Erro ao curtir post sem autenticação"
git commit -m "Fix: Layout quebrado no mobile"

# Updates
git commit -m "Update: Melhorias na performance do feed"
git commit -m "Update: UI do perfil de usuário"

# Docs
git commit -m "Docs: Adiciona guia de contribuição"
git commit -m "Docs: Atualiza README com novas features"
\`\`\`

---

## 🚢 Deploy

### Vercel (Recomendado)
\`\`\`bash
# Instalar Vercel CLI (opcional)
npm i -g vercel

# Deploy
vercel

# Deploy para produção
vercel --prod
\`\`\`

### Netlify
\`\`\`bash
# Build command
npm run build

# Publish directory
dist

# Environment variables
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
\`\`\`

---

## 🧪 Testing (Para implementar)

### Instalar dependências de teste
\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
\`\`\`

### Rodar testes
\`\`\`bash
npm run test
\`\`\`

---

## 📊 Monitoramento

### React Query Devtools
Já está instalado! Abre automaticamente em modo desenvolvimento.

### Supabase Dashboard
Monitore:
- Autenticações
- Database queries
- Storage usage
- API requests

---

## 🔒 Segurança - Checklist

- [x] RLS habilitado em todas as tabelas
- [x] Variáveis de ambiente fora do Git
- [x] Validação de dados no frontend
- [x] Autenticação via Supabase Auth
- [ ] Rate limiting (configurar no Supabase)
- [ ] Sanitização de inputs
- [ ] CSP (Content Security Policy)
- [ ] HTTPS obrigatório em produção

---

## 📱 PWA (Para implementar)

### Adicionar ao package.json
\`\`\`bash
npm install -D vite-plugin-pwa
\`\`\`

### Benefícios
- App instalável
- Funciona offline
- Push notifications
- Melhor performance

---

## 🎯 Próximas Features Sugeridas

1. **Sistema de Notificações**
   - Supabase Realtime
   - Toast notifications
   - Badge de mensagens não lidas

2. **Upload de Vídeos**
   - Compressão client-side
   - Preview antes do upload
   - Progress bar

3. **Stories (24h)**
   - Auto-delete após 24h
   - Visualizações
   - Interações

4. **Busca Avançada**
   - Full-text search no Postgres
   - Filtros por categoria
   - Autocomplete

5. **Gamificação**
   - Sistema de pontos
   - Badges e conquistas
   - Ranking semanal

---

## 🆘 Troubleshooting Rápido

### Erro de Build
\`\`\`bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

### Erro de Types
\`\`\`bash
# Regenerar types do Supabase
npx supabase gen types typescript --project-id seu-projeto-id > src/types/database.types.ts
\`\`\`

### Porta já em uso
\`\`\`bash
# Mudar porta no vite.config.ts
export default defineConfig({
  server: {
    port: 3000  // ou outra porta
  }
})
\`\`\`

---

✨ **Happy Coding!** ✨
