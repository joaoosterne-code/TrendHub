# 🏗️ Arquitetura do Projeto TrendHub

## 📐 Visão Geral da Arquitetura

\`\`\`
┌─────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Pages      │  │  Components  │  │    Hooks     │ │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘ │
│         │                 │                  │          │
│         └─────────────────┴──────────────────┘          │
│                           │                             │
│  ┌────────────────────────┴────────────────────────┐   │
│  │         State Management (Zustand)              │   │
│  └────────────────────────┬────────────────────────┘   │
│                           │                             │
│  ┌────────────────────────┴────────────────────────┐   │
│  │      Data Layer (TanStack Query)                │   │
│  └────────────────────────┬────────────────────────┘   │
└───────────────────────────┼─────────────────────────────┘
                            │
                   ┌────────┴────────┐
                   │  Supabase SDK   │
                   └────────┬────────┘
                            │
┌───────────────────────────┼─────────────────────────────┐
│                    BACKEND (Supabase)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │     Auth     │  │   Database   │  │   Storage    │ │
│  │   (JWT)      │  │ (Postgres)   │  │  (S3-like)   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │        Row Level Security (RLS)                  │  │
│  └──────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
\`\`\`

---

## 📂 Estrutura Detalhada de Diretórios

### `/src/components/`

Componentes React reutilizáveis organizados por domínio:

#### `/auth/` - Autenticação
- **AuthProvider.tsx**: Context provider que gerencia estado de autenticação
- **LoginForm.tsx**: Formulário de login com validação
- **SignupForm.tsx**: Formulário de cadastro com validação

#### `/layout/` - Layout
- **Layout.tsx**: Container principal com navbar e footer
- **Navbar.tsx**: Navegação principal (desktop e mobile)

#### `/ui/` - Componentes Base
- **Button.tsx**: Botão com variantes (primary, secondary, accent, ghost, danger)
- **Card.tsx**: Card com subcomponentes (Header, Content, Footer)
- **Input.tsx**: Input controlado com label e erro

### `/src/pages/`

Páginas da aplicação (um arquivo por rota):

- **AuthPage.tsx**: Login/Cadastro
- **HomePage.tsx**: Feed principal
- **ExplorePage.tsx**: Explorar comunidades
- **CreatePage.tsx**: Criar novo post
- **MessagesPage.tsx**: Mensagens privadas
- **ProfilePage.tsx**: Perfil do usuário

### `/src/hooks/`

Custom React hooks:

- **useAuth.ts**: Hook para gerenciar autenticação (session, login, logout)

### `/src/lib/`

Configurações e inicializações:

- **supabase.ts**: Cliente Supabase + helpers (uploadImage, deleteImage)
- **queryClient.ts**: Configuração do TanStack Query

### `/src/store/`

Zustand stores para estado global:

- **authStore.ts**: Estado de autenticação (user, loading, signOut)
- **themeStore.ts**: Estado do tema (light/dark, toggle, persist)

### `/src/types/`

TypeScript types e interfaces:

- **database.types.ts**: Types gerados do schema Supabase

### `/src/utils/`

Funções utilitárias:

- **cn.ts**: Merge de classes CSS (clsx + tailwind-merge)

---

## 🔄 Fluxo de Dados

### 1. Autenticação

\`\`\`
User Action (Login)
    ↓
LoginForm.tsx
    ↓
supabase.auth.signInWithPassword()
    ↓
Supabase Auth (JWT)
    ↓
onAuthStateChange listener (useAuth.ts)
    ↓
authStore.setUser()
    ↓
App re-renders com user autenticado
    ↓
Redirect para HomePage
\`\`\`

### 2. Fetching de Dados

\`\`\`
Component Mount
    ↓
useQuery hook (TanStack Query)
    ↓
supabase.from('table').select()
    ↓
RLS checks (Supabase)
    ↓
Data returned
    ↓
Query cache (TanStack Query)
    ↓
Component renders com data
\`\`\`

### 3. Mutations (Create/Update/Delete)

\`\`\`
User Action (ex: Criar Post)
    ↓
useMutation hook
    ↓
supabase.from('posts').insert()
    ↓
RLS checks
    ↓
Database update
    ↓
Optimistic update (optional)
    ↓
Invalidate queries
    ↓
UI re-fetches e atualiza
\`\`\`

---

## 🗄️ Schema do Banco de Dados

### Relacionamentos Principais

\`\`\`
auth.users (Supabase)
    ↓ (1:1)
profiles
    ↓ (1:N)
    ├─→ posts (author_id)
    ├─→ communities (owner_id)
    ├─→ comments (author_id)
    ├─→ likes (user_id)
    └─→ messages (sender_id, receiver_id)

communities
    ↓ (1:N)
    ├─→ posts (community_id)
    └─→ community_members (community_id)

posts
    ↓ (1:N)
    ├─→ likes (post_id)
    └─→ comments (post_id)
\`\`\`

### Tabelas e Propósitos

| Tabela | Propósito | Campos Principais |
|--------|-----------|-------------------|
| `profiles` | Perfis de usuários | username, avatar_url, bio |
| `communities` | Comunidades/Desafios | titulo, categoria, status |
| `posts` | Postagens | content, media_url, likes_count |
| `likes` | Curtidas | post_id, user_id |
| `comments` | Comentários | post_id, content |
| `follows` | Seguir usuários | follower_id, following_id |
| `messages` | Mensagens privadas | sender_id, receiver_id, content |
| `community_members` | Membros de comunidades | community_id, user_id, role |

---

## 🎨 Sistema de Temas

### Theme Store (Zustand + Persist)

\`\`\`typescript
interface ThemeState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme) => void;
}
\`\`\`

### Implementação

1. **HTML Class**: \`<html class="dark">\`
2. **Tailwind Dark Mode**: Prefixo \`dark:\`
3. **LocalStorage**: Persiste preferência do usuário
4. **CSS Variables**: Cores personalizadas no \`:root\`

### Cores do Tema

#### Light Mode
- Background: White (#FFFFFF)
- Surface: Slate-50 (#F8FAFC)
- Text: Slate-900 (#0F172A)

#### Dark Mode
- Background: Slate-950 (#0F172A)
- Surface: Slate-900 (#1E293B)
- Text: Slate-50 (#F8FAFC)

#### Cores de Marca (ambos os temas)
- Primary: Cyan-500 (#06B6D4)
- Secondary: Blue-600 (#2563EB)
- Accent: Violet-600 (#8B5CF6)

---

## 🔐 Segurança - Row Level Security

### Estratégia de RLS

1. **Público**: Dados visíveis para todos (posts, comunidades ativas)
2. **Privado**: Apenas dono acessa (mensagens, drafts)
3. **Híbrido**: Donos editam, todos veem (perfis)

### Exemplo de Policy

\`\`\`sql
-- Posts são públicos para leitura
CREATE POLICY "Posts são visíveis para todos"
ON public.posts FOR SELECT
USING (true);

-- Apenas autor pode editar
CREATE POLICY "Autores podem atualizar seus posts"
ON public.posts FOR UPDATE
USING (auth.uid() = author_id);
\`\`\`

---

## 📊 State Management

### Zustand Stores

#### Auth Store
- **Propósito**: Gerenciar usuário autenticado
- **Escopo**: Global
- **Persist**: Não (Supabase gerencia sessão)

#### Theme Store
- **Propósito**: Tema claro/escuro
- **Escopo**: Global
- **Persist**: Sim (localStorage)

### TanStack Query

- **Queries**: Fetch de dados com cache
- **Mutations**: Create/Update/Delete
- **Invalidation**: Atualiza cache após mutations
- **Optimistic Updates**: UI atualiza antes da resposta

---

## 🚀 Performance

### Otimizações Implementadas

1. **Code Splitting**: React.lazy (quando necessário)
2. **Memoization**: useCallback, useMemo (quando necessário)
3. **Query Cache**: TanStack Query (5 min staleTime)
4. **Image Optimization**: Compressão antes de upload
5. **Lazy Loading**: Carregar componentes sob demanda

### Métricas Alvo

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Lighthouse Score**: > 90

---

## 🧪 Testing Strategy (Para Implementar)

### Unit Tests
- Componentes UI (Button, Input, Card)
- Hooks customizados (useAuth)
- Utilities (cn)

### Integration Tests
- Fluxo de autenticação completo
- CRUD de posts e comunidades
- Interações sociais (like, comment)

### E2E Tests
- Jornada do usuário completa
- Cadastro → Login → Criar Post → Logout

---

## 📦 Build e Deploy

### Vite Build Process

\`\`\`
Source Code
    ↓
TypeScript Compilation
    ↓
Tailwind CSS Processing
    ↓
Asset Optimization
    ↓
Bundle (ESM)
    ↓
/dist/index.html (Single Page App)
\`\`\`

### Deploy Pipeline (Vercel)

\`\`\`
Git Push (main)
    ↓
Vercel CI detects change
    ↓
Install dependencies
    ↓
Run build command
    ↓
Deploy to CDN
    ↓
Invalidate cache
    ↓
✅ Live!
\`\`\`

---

## 🔄 Desenvolvimento - Workflow

### 1. Nova Feature

\`\`\`bash
git checkout -b feature/nome-da-feature
# Desenvolver
git commit -m "Add: Nova feature X"
git push origin feature/nome-da-feature
# Pull Request
# Code Review
# Merge
\`\`\`

### 2. Bug Fix

\`\`\`bash
git checkout -b fix/nome-do-bug
# Corrigir
git commit -m "Fix: Corrige bug Y"
git push origin fix/nome-do-bug
# Pull Request
# Merge
\`\`\`

### 3. Hotfix (Produção)

\`\`\`bash
git checkout -b hotfix/problema-critico
# Corrigir urgente
git commit -m "Hotfix: Resolve problema Z"
git push origin hotfix/problema-critico
# Merge direto para main
# Deploy imediato
\`\`\`

---

## 📚 Recursos e Referências

### Documentação
- [React](https://react.dev)
- [Supabase](https://supabase.com/docs)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)

### Ferramentas
- [Supabase CLI](https://supabase.com/docs/guides/cli)
- [Vercel CLI](https://vercel.com/docs/cli)
- [React DevTools](https://react.dev/learn/react-developer-tools)

---

✨ Este documento é um guia vivo - atualize conforme o projeto evolui!
