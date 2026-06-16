# ⚡ TrendHub - Quickstart Guide

## 🎯 Resumo Executivo

**TrendHub** é uma rede social moderna focada em trends, desafios criativos e microcomunidades, construída com:
- ⚛️ React 19 + TypeScript + Vite
- 🎨 Tailwind CSS 4 (tema claro/escuro)
- 🔥 Supabase (Auth + Database + Storage)
- 📊 TanStack Query para data fetching
- 🔄 Zustand para state management

---

## 🚀 Início Rápido (5 minutos)

### 1. Instale as dependências
\`\`\`bash
npm install
\`\`\`

### 2. Configure o Supabase

#### 2.1 Crie um projeto em [supabase.com](https://supabase.com)
- Escolha região: South America
- Guarde a senha do banco de dados

#### 2.2 Execute o schema SQL
1. Copie todo o conteúdo de `supabase-schema.sql`
2. No Supabase Dashboard: SQL Editor → New Query
3. Cole e execute (Run)

#### 2.3 Configure Storage
Crie 3 buckets **públicos**:
- `avatars` (2MB limit)
- `posts` (10MB limit)
- `communities` (5MB limit)

### 3. Configure as variáveis de ambiente
\`\`\`bash
cp .env.example .env
\`\`\`

Edite `.env` com suas credenciais:
\`\`\`
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...
\`\`\`

**Onde encontrar:**
Settings > API > Project URL e anon/public key

### 4. Inicie o servidor
\`\`\`bash
npm run dev
\`\`\`

Acesse: **http://localhost:5173**

---

## 📋 Checklist Completo

- [x] ✅ Projeto clonado
- [ ] ✅ Dependências instaladas (`npm install`)
- [ ] ✅ Projeto Supabase criado
- [ ] ✅ Schema SQL executado
- [ ] ✅ Buckets de storage criados
- [ ] ✅ Arquivo `.env` configurado
- [ ] ✅ Servidor rodando localmente
- [ ] ✅ Primeiro usuário criado
- [ ] ✅ Deploy na Vercel configurado

---

## 🎨 Stack Visual

### Paleta de Cores
- **Primária**: Ciano (#06B6D4) - Ação principal
- **Secundária**: Azul (#2563EB) - Elementos secundários
- **Destaque**: Violeta (#8B5CF6) - CTAs importantes
- **Fundo Escuro**: #0F172A (Slate-950)
- **Fundo Claro**: #FFFFFF (White)

### Componentes UI Disponíveis
- `<Button>` - 5 variantes (primary, secondary, accent, ghost, danger)
- `<Input>` - Com label e mensagem de erro
- `<Card>` - Com Header, Content e Footer

---

## 📂 Arquivos Importantes

| Arquivo | Descrição |
|---------|-----------|
| `supabase-schema.sql` | Schema completo do banco (RLS incluído) |
| `.env.example` | Template de variáveis de ambiente |
| `src/App.tsx` | Rotas e providers principais |
| `src/lib/supabase.ts` | Cliente Supabase + helpers |
| `src/index.css` | Tema customizado do Tailwind |
| `README.md` | Documentação completa |
| `SETUP.md` | Guia passo a passo detalhado |
| `COMMANDS.md` | Lista de comandos úteis |

---

## 🗄️ Tabelas do Banco

| Tabela | O que armazena | Campos principais |
|--------|----------------|-------------------|
| `profiles` | Perfis de usuários | username, avatar_url, bio |
| `communities` | Comunidades/Desafios | titulo, categoria, status |
| `posts` | Postagens | content, media_url, likes_count |
| `likes` | Curtidas | post_id, user_id |
| `comments` | Comentários | post_id, content |
| `follows` | Seguir usuários | follower_id, following_id |
| `messages` | Mensagens privadas | sender_id, receiver_id |

**⚠️ Todas têm Row Level Security (RLS) configurado!**

---

## 🔐 Primeiro Acesso

### Opção 1: Criar conta normalmente
1. Clique em "Cadastre-se"
2. Preencha dados
3. Confirme email (se habilitado)

### Opção 2: Desabilitar confirmação de email (DEV)
No Supabase:
1. Authentication > Settings
2. Desmarque "Enable email confirmations"
3. Agora pode criar conta sem verificar email

---

## 🚢 Deploy na Vercel

### Método 1: Via GitHub
1. Push código para GitHub
2. Importe no Vercel
3. Configure variáveis de ambiente:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy automático!

### Método 2: Vercel CLI
\`\`\`bash
npm i -g vercel
vercel
\`\`\`

---

## 🎯 Features Implementadas

### ✅ Pronto para uso
- [x] Autenticação (login, cadastro, logout)
- [x] Tema claro/escuro com persistência
- [x] Rotas protegidas
- [x] Layout responsivo (desktop + mobile)
- [x] Navegação principal
- [x] Estrutura de páginas

### 🚧 Precisa implementar (próximos passos)
- [ ] CRUD de posts (create, read, update, delete)
- [ ] CRUD de comunidades
- [ ] Sistema de likes (com optimistic update)
- [ ] Comentários
- [ ] Mensagens privadas
- [ ] Upload de imagens
- [ ] Feed personalizado
- [ ] Busca e filtros

---

## 📊 Como Implementar Features

### Exemplo: Criar Post

#### 1. Hook de Mutation
\`\`\`typescript
// src/hooks/usePosts.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { content: string }) => {
      const { data: post, error } = await supabase
        .from('posts')
        .insert(data)
        .select()
        .single();
      
      if (error) throw error;
      return post;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};
\`\`\`

#### 2. Usar no Componente
\`\`\`typescript
// src/pages/CreatePage.tsx
const { mutate, isPending } = useCreatePost();

const handleSubmit = (e) => {
  e.preventDefault();
  mutate({ content: text });
};
\`\`\`

---

## 🛠️ Comandos Essenciais

\`\`\`bash
# Desenvolvimento
npm run dev          # Inicia servidor local

# Build
npm run build        # Build para produção
npm run preview      # Preview do build

# Deploy
vercel              # Deploy no Vercel
vercel --prod       # Deploy para produção
\`\`\`

---

## 🐛 Problemas Comuns

### Erro: "Invalid API key"
**Solução**: Verifique se copiou a chave `anon` (não `service_role`)

### Erro: "Failed to fetch"
**Solução**: Verifique se o Project URL está correto no `.env`

### Build falha
**Solução**: 
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

### RLS bloqueia tudo
**Solução**: Execute novamente o `supabase-schema.sql` completo

---

## 📚 Documentação Adicional

- **README.md**: Documentação completa do projeto
- **SETUP.md**: Guia passo a passo detalhado
- **COMMANDS.md**: Lista completa de comandos
- **PROJECT_STRUCTURE.md**: Arquitetura e fluxo de dados

---

## 🎓 Próximos Passos Sugeridos

1. **Configure o Supabase** (essencial)
2. **Crie seu primeiro usuário** (teste autenticação)
3. **Implemente CRUD de posts** (funcionalidade core)
4. **Adicione upload de imagens** (UX melhor)
5. **Crie sistema de likes** (interação social)
6. **Deploy na Vercel** (mostre ao mundo!)

---

## 🆘 Precisa de Ajuda?

- 📖 Leia o **SETUP.md** para guia detalhado
- 🔍 Verifique **COMMANDS.md** para comandos
- 🏗️ Consulte **PROJECT_STRUCTURE.md** para arquitetura
- 🌐 Documentação oficial: [Supabase](https://supabase.com/docs) | [React](https://react.dev)

---

## ⭐ Dica Final

Depois de configurar tudo, faça um commit:

\`\`\`bash
git add .
git commit -m "Setup: TrendHub configurado e funcionando"
git push
\`\`\`

---

**🚀 Bom desenvolvimento! Divirta-se construindo o TrendHub!**
