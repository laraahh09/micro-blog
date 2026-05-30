# Micro-blog - Plataforma de Histórias Compartilhadas

Uma plataforma moderna para compartilhar histórias, experiências e momentos do dia a dia com a comunidade. Micro-blog permite que você crie, edite e compartilhe suas narrativas pessoais de forma simples e elegante.

## Visão Geral

Micro-blog é uma aplicação full-stack que oferece uma experiência fluida para criadores de conteúdo compartilharem suas histórias. Com foco em simplicidade e design intuitivo, a plataforma facilita conexões autênticas entre usuários através de narrativas pessoais.

### Funcionalidades Principais
- Autenticação segura com JWT
- Perfis públicos personalizados
- Criação, edição e gerenciamento de histórias
- Feed dinâmico em tempo real
- Sistema de perfis com histórico de publicações

## Arquitetura Técnica

| Camada | Tecnologias |
|--------|------------|
| **Backend** | Node.js, Fastify, TypeScript, Prisma, PostgreSQL, JWT |
| **Frontend** | React, Vite, TypeScript, Tailwind CSS, React Router, Axios |

## Estrutura do Projeto

```
micro-blog/
├── backend/          # API REST e lógica de negócio
├── frontend/         # Interface do usuário
├── .vscode/          # Configurações do editor
├── README.md         # Este arquivo
└── tsconfig.json     # Configuração TypeScript compartilhada
```

## Guia de Instalação

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- npm ou yarn

### 1. Configuração do Banco de Dados

O projeto utiliza PostgreSQL. Configure a variável de ambiente:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/chronicle"
```

Consulte `backend/.env.example` para mais detalhes.

### 2. Inicializar o Backend

```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run dev
```

A API estará disponível em:
- `http://localhost:3333`
- `http://localhost:3333/health` (verificação de saúde)

### 3. Inicializar o Frontend

```bash
cd frontend
npm install
npm run dev
```

A aplicação estará disponível em:
- `http://localhost:5173`

### 4. Iniciar Tudo de Uma Vez

A partir do diretório raiz:

```bash
npm install
npm run dev
```

Este comando inicia backend e frontend simultaneamente.

## Build para Produção

```bash
# Backend
cd backend
npm run build

# Frontend
cd ../frontend
npm run build
```

## Regras de Negócio

1. **Visitantes** podem visualizar o feed público, perfis e histórias
2. **Usuários autenticados** podem criar, editar e deletar suas próprias histórias
3. **Validações de segurança** são executadas no backend
4. **O frontend** não é considerado camada de segurança

## Modelo de Dados

A aplicação gerencia:
- **Usuários**: Autenticação e perfis públicos
- **Histórias**: Conteúdo criado pelos usuários
- **Perfis**: Informações públicas e histórico de publicações

## Contribuição

Este projeto foi desenvolvido como atividade educacional. Sinta-se livre para explorar, aprender e adaptar conforme necessário.

## Licença

Projeto educacional - Uso livre para fins de aprendizado.
