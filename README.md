# 🚀 TrendHub - Rede Social de Trends e Comunidades

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

> Uma rede social moderna focada em trends, desafios criativos e microcomunidades.

## ✨ Características

- 🎨 **Interface Moderna**: Design limpo com suporte a tema claro/escuro
- 🔐 **Autenticação Segura**: Powered by Supabase Auth
- 🌐 **Comunidades**: Crie e participe de comunidades temáticas
- 📱 **Responsivo**: Otimizado para desktop e mobile
- ⚡ **Performance**: Built with Vite para desenvolvimento rápido
- 🔒 **Segurança**: Row Level Security (RLS) no Supabase
- 💬 **Mensagens Privadas**: Chat direto entre usuários
- ❤️ **Interações Sociais**: Likes, comentários e compartilhamentos

## 🛠 Stack Tecnológica

### Frontend
- **Framework**: React 19 com TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM
- **State Management**: Zustand + TanStack Query
- **UI Components**: Componentes customizados + Lucide Icons

### Backend
- **BaaS**: Supabase
  - Authentication
  - PostgreSQL Database
  - Storage
  - Row Level Security

### Deploy
- **Hosting**: Vercel (recomendado)
- **CI/CD**: GitHub Actions (opcional)

## 📋 Pré-requisitos

- Node.js 18+ e npm/yarn
- Conta no Supabase (gratuita)
- Conta no Vercel para deploy (gratuita)

## 🚀 Instalação e Configuração

### 1. Clone o repositório

\`\`\`bash
git clone https://github.com/seu-usuario/trendhub.git
cd trendhub
\`\`\`

### 2. Instale as dependências

\`\`\`bash
npm install
# ou
yarn install
\`\`\`

### 3. Configure o Supabase

1. Crie um novo projeto em [supabase.com](https://supabase.com)
2. No SQL Editor do Supabase, execute o script `supabase-schema.sql`
3. Configure os buckets de Storage:
   - `avatars`: para fotos de perfil
   - `posts`: para mídia de posts
   - `communities`: para imagens de comunidades

### 4. Configure as variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

\`\`\`bash
cp .env.example .env
\`\`\`

Edite `.env` e adicione suas credenciais do Supabase:

\`\`\`env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
\`\`\`

**Onde encontrar:**
- Acesse: Project Settings > API
- URL: Project URL
- Key: anon/public key

### 5. Inicie o servidor de desenvolvimento

\`\`\`bash
npm run dev
# ou
yarn dev
\`\`\`

Acesse: `http://localhost:5173`

## 📁 Estrutura do Projeto

\`\`\`
trendhub/
├── src/
│   ├── components/
│   │   ├── auth/              # Componentes de autenticação
│   │   ├── layout/            # Layout e navegação
│   │   └── ui/                # Componentes UI reutilizáveis
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Configurações (Supabase, QueryClient)
│   ├── pages/                 # Páginas da aplicação
│   ├── store/                 # Zustand stores (auth, theme)
│   ├── types/                 # TypeScript types
│   ├── utils/                 # Funções utilitárias
│   ├── App.tsx                # Componente principal
│   ├── main.tsx               # Entry point
│   └── index.css              # Estilos globais
├── supabase-schema.sql        # Schema do banco de dados
├── .env.example               # Exemplo de variáveis de ambiente
└── package.json
\`\`\`

## 🗄️ Schema do Banco de Dados

### Tabelas Principais

- **profiles**: Perfis de usuários
- **communities**: Comunidades/Desafios
- **posts**: Postagens dos usuários
- **likes**: Curtidas em posts
- **comments**: Comentários
- **follows**: Relacionamentos de seguir
- **messages**: Mensagens privadas
- **community_members**: Membros de comunidades

### Row Level Security (RLS)

Todas as tabelas possuem políticas RLS configuradas para garantir:
- Usuários só acessam dados permitidos
- Owners podem editar/deletar seus recursos
- Dados públicos são visíveis para todos

## 🎨 Tema e Cores

### Paleta de Cores

- **Primária**: Ciano (#06B6D4) - Ação principal
- **Secundária**: Azul (#2563EB) - Elementos secundários
- **Destaque**: Violeta (#8B5CF6) - CTAs especiais
- **Fundo Escuro**: #0F172A
- **Neutros**: Tons de cinza para contraste

### Classes Customizadas

\`\`\`css
.gradient-primary    /* Gradiente Ciano -> Azul */
.gradient-accent     /* Gradiente Violeta -> Rosa */
.card-glass         /* Efeito glassmorphism */
.btn-primary        /* Botão primário */
.btn-secondary      /* Botão secundário */
.btn-accent         /* Botão destaque */
\`\`\`

## 📦 Build e Deploy

### Build para produção

\`\`\`bash
npm run build
# ou
yarn build
\`\`\`

### Deploy na Vercel

1. Push seu código para GitHub
2. Importe o projeto no [Vercel](https://vercel.com)
3. Configure as variáveis de ambiente:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy! 🚀

### Deploy manual

\`\`\`bash
npm run build
vercel --prod
\`\`\`

## 🔐 Segurança

- ✅ RLS habilitado em todas as tabelas
- ✅ Autenticação JWT do Supabase
- ✅ Validação de dados no frontend e backend
- ✅ HTTPS obrigatório em produção
- ✅ Políticas de CORS configuradas
- ✅ Rate limiting no Supabase

## 🎯 Roadmap

- [ ] Sistema de notificações em tempo real
- [ ] Upload de vídeos nativos
- [ ] Stories efêmeras (24h)
- [ ] Ranking de usuários e comunidades
- [ ] Sistema de badges e conquistas
- [ ] PWA (Progressive Web App)
- [ ] App mobile com React Native
- [ ] Moderação automática com IA

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: Nova feature incrível'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request

### Convenções de Commit

- `Add:` Nova funcionalidade
- `Fix:` Correção de bug
- `Update:` Atualização de código existente
- `Remove:` Remoção de código
- `Docs:` Documentação
- `Style:` Formatação de código

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ por [Seu Nome]

## 🙏 Agradecimentos

- [Supabase](https://supabase.com) - Backend as a Service
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Lucide Icons](https://lucide.dev) - Ícones
- [React Query](https://tanstack.com/query) - Data fetching

---

⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!
