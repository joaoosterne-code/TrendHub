# 🔧 Guia de Configuração Detalhado - TrendHub

## 📝 Checklist de Setup

- [ ] Node.js 18+ instalado
- [ ] Projeto clonado e dependências instaladas
- [ ] Conta Supabase criada
- [ ] Schema SQL executado no Supabase
- [ ] Buckets de Storage configurados
- [ ] Variáveis de ambiente configuradas
- [ ] Aplicação rodando localmente
- [ ] Deploy configurado na Vercel

---

## 1️⃣ Configuração do Supabase

### 1.1 Criar Projeto

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "New Project"
3. Preencha:
   - **Name**: TrendHub
   - **Database Password**: Escolha uma senha forte (guarde!)
   - **Region**: Escolha mais próxima do Brasil (ex: South America)
4. Aguarde ~2 minutos para o projeto ser criado

### 1.2 Executar Schema SQL

1. No dashboard do Supabase, vá em **SQL Editor**
2. Clique em "New Query"
3. Copie todo o conteúdo do arquivo `supabase-schema.sql`
4. Cole no editor
5. Clique em "Run" (ou pressione Ctrl/Cmd + Enter)
6. Verifique se não há erros
7. ✅ Sucesso! Você verá "Success. No rows returned"

### 1.3 Configurar Storage

1. No menu lateral, clique em **Storage**
2. Crie os seguintes buckets (todos públicos):

#### Bucket: avatars
- Nome: `avatars`
- Public: ✅ Yes
- File size limit: 2MB
- Allowed MIME types: `image/*`

#### Bucket: posts
- Nome: `posts`
- Public: ✅ Yes
- File size limit: 10MB
- Allowed MIME types: `image/*,video/*`

#### Bucket: communities
- Nome: `communities`
- Public: ✅ Yes
- File size limit: 5MB
- Allowed MIME types: `image/*`

### 1.4 Configurar Políticas de Storage

Para cada bucket, adicione as seguintes políticas no SQL Editor:

\`\`\`sql
-- Policy para AVATARS
CREATE POLICY "Usuários podem fazer upload de avatares"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Avatares são públicos"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

CREATE POLICY "Usuários podem deletar seus avatares"
ON storage.objects FOR DELETE
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Repita para 'posts' e 'communities'
\`\`\`

### 1.5 Obter Credenciais

1. Vá em **Settings** > **API**
2. Copie:
   - **Project URL**: Exemplo: `https://abc123.supabase.co`
   - **anon/public key**: Chave grande começando com `eyJ...`

---

## 2️⃣ Configuração Local

### 2.1 Instalar Dependências

\`\`\`bash
npm install
\`\`\`

### 2.2 Configurar Variáveis de Ambiente

\`\`\`bash
cp .env.example .env
\`\`\`

Edite `.env`:

\`\`\`env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

### 2.3 Testar Aplicação

\`\`\`bash
npm run dev
\`\`\`

Acesse: `http://localhost:5173`

---

## 3️⃣ Primeiro Uso

### 3.1 Criar Primeiro Usuário

1. Clique em "Cadastre-se"
2. Preencha:
   - Nome completo
   - Username (só letras, números e _)
   - Email
   - Senha (mínimo 6 caracteres)
3. Clique em "Criar Conta"
4. **IMPORTANTE**: Verifique seu email e clique no link de confirmação

### 3.2 Configurar Email no Supabase (Desenvolvimento)

Por padrão, Supabase requer confirmação de email. Para desenvolvimento:

1. Vá em **Authentication** > **Settings**
2. Em "User Signups", desmarque "Enable email confirmations"
3. Salve

Agora você pode criar contas sem verificação de email!

### 3.3 Testar Funcionalidades

- ✅ Login/Logout
- ✅ Trocar tema claro/escuro
- ✅ Navegar entre páginas
- ✅ Ver perfil

---

## 4️⃣ Deploy na Vercel

### 4.1 Conectar GitHub

1. Push seu código para GitHub:

\`\`\`bash
git init
git add .
git commit -m "Initial commit: TrendHub"
git branch -M main
git remote add origin https://github.com/seu-usuario/trendhub.git
git push -u origin main
\`\`\`

### 4.2 Importar no Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe seu repositório do GitHub
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 4.3 Adicionar Variáveis de Ambiente

No Vercel, em "Environment Variables", adicione:

- `VITE_SUPABASE_URL`: Seu URL do Supabase
- `VITE_SUPABASE_ANON_KEY`: Sua chave anon

### 4.4 Deploy

1. Clique em "Deploy"
2. Aguarde ~2 minutos
3. ✅ Seu app está no ar!

---

## 5️⃣ Troubleshooting

### Erro: "Invalid API key"
- ✅ Verifique se copiou a chave `anon/public` (não a `service_role`)
- ✅ Verifique se o `.env` está na raiz do projeto
- ✅ Reinicie o servidor de desenvolvimento

### Erro: "Failed to fetch"
- ✅ Verifique se o Project URL está correto
- ✅ Verifique conexão com internet
- ✅ Verifique se o projeto Supabase está ativo

### Erro: "Row Level Security"
- ✅ Execute todo o schema SQL novamente
- ✅ Verifique se as policies foram criadas no SQL Editor

### Usuário não consegue se cadastrar
- ✅ Desabilite confirmação de email (ver seção 3.2)
- ✅ Verifique se a tabela `profiles` existe
- ✅ Verifique se o trigger `on_auth_user_created` foi criado

### Storage não funciona
- ✅ Verifique se os buckets foram criados
- ✅ Verifique se estão marcados como "public"
- ✅ Verifique as políticas de storage

---

## 6️⃣ Próximos Passos

Agora que tudo está configurado:

1. **Explore o código**: Veja como os componentes estão estruturados
2. **Crie sua primeira comunidade**: Teste o CRUD completo
3. **Personalize o tema**: Ajuste cores no `index.css`
4. **Adicione features**: Use o schema como base para expandir

---

## 📞 Suporte

Problemas? Verifique:
- [Documentação do Supabase](https://supabase.com/docs)
- [Documentação do Vite](https://vitejs.dev)
- [Issues no GitHub](https://github.com/seu-usuario/trendhub/issues)

---

✨ **Dica Pro**: Depois de configurado, faça um commit para marcar esse milestone!

\`\`\`bash
git add .
git commit -m "Setup: Supabase e variáveis de ambiente configuradas"
git push
\`\`\`
