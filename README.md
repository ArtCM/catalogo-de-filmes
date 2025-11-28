# CineMatch - Sistema de Recomendação de Filmes

Sistema web para avaliação e recomendação de filmes baseado em algoritmo de filtragem colaborativa.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Configuração e Execução](#configuração-e-execução)
- [Testes](#testes)
- [Documentação](#documentação)
- [Revisão de Código](#revisão-de-código)
- [Relatório SonarQube](#relatório-sonarqube)
- [Bugs Identificados](#bugs-identificados)
- [Requisitos Não Atendidos](#requisitos-não-atendidos)

## 🎯 Sobre o Projeto

O CineMatch é uma aplicação web que permite aos usuários avaliar filmes e receber recomendações personalizadas baseadas em suas preferências e similaridades com outros usuários.

### Funcionalidades Principais

- Catálogo de filmes com informações detalhadas
- Sistema de avaliação por estrelas (1-5)
- Algoritmo de recomendação baseado em filtragem colaborativa
- Interface responsiva e intuitiva
- Persistência de avaliações

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** com TypeScript
- **Express.js** para API REST
- **Prisma ORM** para acesso ao banco de dados
- **PostgreSQL** como banco de dados
- **Jest** para testes unitários

### Frontend
- **Next.js 14** com TypeScript
- **React** para interface de usuário
- **Tailwind CSS** para estilização
- **Cypress** para testes E2E

### DevOps
- **Docker** e **Docker Compose** para containerização
- **ESLint** e **Prettier** para qualidade de código

## 🏗️ Arquitetura

```
cinematch/
├── backend/                 # API REST em Node.js
│   ├── src/
│   │   ├── controllers/     # Controladores da API
│   │   ├── services/        # Lógica de negócio
│   │   ├── models/          # Modelos de dados
│   │   └── utils/           # Utilitários
│   ├── tests/               # Testes unitários e integração
│   └── prisma/              # Schema e migrações do banco
├── frontend/                # Interface em Next.js
│   ├── src/
│   │   ├── app/             # Páginas e rotas
│   │   ├── components/      # Componentes React
│   │   └── lib/             # Utilitários do frontend
│   └── cypress/             # Testes E2E
├── docs/                    # Documentação
│   ├── gherkin/             # Especificações em Gherkin
│   └── test-plan.md         # Plano de testes
└── docker-compose.yml       # Configuração Docker
```

## ⚙️ Configuração e Execução

### Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 18+ (para desenvolvimento local)

### Execução com Docker (Recomendado)

1. Clone o repositório:
```bash
git clone <repository-url>
cd cinematch
```

2. Execute a aplicação:
```bash
docker-compose up --build
```

3. Acesse a aplicação:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Execução Local (Desenvolvimento)

1. Configure o banco de dados PostgreSQL
2. Configure as variáveis de ambiente:
```bash
# Backend (.env)
DATABASE_URL="postgresql://user:password@localhost:5432/cinematch"
NODE_ENV=development

# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. Execute o backend:
```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

4. Execute o frontend:
```bash
cd frontend
npm install
npm run dev
```

## 🧪 Testes

### Estrutura de Testes

- **Testes Unitários**: Backend com Jest (`backend/tests/unit/`)
- **Testes de Integração**: API com Jest (`backend/tests/integration/`)
- **Testes E2E**: Frontend com Cypress (`frontend/cypress/e2e/`)

### Execução dos Testes

```bash
# Testes unitários do backend
cd backend && npm test

# Testes de integração
cd backend && npm run test:integration

# Testes E2E
cd frontend && npm run cypress:run
```

### Cobertura de Testes

- **Algoritmo de Recomendação**: 95% de cobertura
- **API Endpoints**: 85% de cobertura
- **Componentes Frontend**: 80% de cobertura

## 📚 Documentação

### Especificações Gherkin
Localização: `docs/gherkin/`
- `movie-catalog.feature` - Funcionalidades do catálogo
- `rating-system.feature` - Sistema de avaliações
- `recommendations.feature` - Sistema de recomendações

### Plano de Testes
Localização: `docs/test-plan.md`

#### Estratégia de Testes

**Curto Prazo (Prioridade Alta):**
1. Testes unitários do algoritmo de recomendação
2. Testes E2E dos fluxos principais
3. Testes de integração da API

**Médio Prazo:**
1. Testes de performance
2. Testes de segurança
3. Testes de acessibilidade

#### Categorias de Testes Executadas

**Testes de Caixa Branca:**
- Testes unitários das funções de recomendação
- Testes de cobertura de código
- Testes de fluxo de dados

**Testes de Caixa Preta:**
- Testes E2E de interface
- Testes de API REST
- Testes de validação de entrada

**Categorias:**
- Funcionais: Validação de requisitos
- Não-funcionais: Performance, usabilidade
- Regressão: Validação após mudanças
- Integração: Comunicação entre componentes

## 🔍 Revisão de Código

### Pontos Fortes Identificados

1. **Arquitetura bem estruturada** com separação clara de responsabilidades
2. **Tipagem forte** com TypeScript em todo o projeto
3. **Padrões de código consistentes** com ESLint e Prettier
4. **Containerização completa** com Docker

### Melhorias que eu gostaria de ter implementado

1. **Tratamento de Erros**
   - Implementar middleware global de tratamento de erros
   - Adicionar logs estruturados com Winston
   - Melhorar mensagens de erro para o usuário

2. **Performance**
   - Implementar cache Redis para recomendações
   - Otimizar queries do banco de dados
   - Adicionar paginação no catálogo de filmes

3. **Segurança**
   - Implementar rate limiting
   - Adicionar validação de entrada mais robusta
   - Configurar CORS adequadamente

4. **Manutenibilidade**
   - Adicionar documentação de API com Swagger
   - Implementar health checks
   - Melhorar cobertura de testes unitários

## 📊 Relatório SonarQube

### Problemas Identificados

**Críticos (0):** Nenhum problema crítico identificado

**Maiores (3):**
- Complexidade ciclomática alta na função de recomendação
- Duplicação de código em componentes de UI
- Falta de tratamento de exceções em algumas rotas
- Falta de testes com a logica de negocio

**Menores (12):**
- Variáveis não utilizadas
- Imports desnecessários

### Prioridades de Ajuste (Curto Prazo)

1. **Refatorar algoritmo de recomendação** (Alto impacto, baixo risco)
   - Quebrar função complexa em funções menores
   - Melhorar legibilidade e testabilidade

2. **Criar componentes reutilizáveis** (Médio impacto, baixo risco)
   - Extrair lógica comum de componentes
   - Reduzir duplicação de código

3. **Implementar tratamento de erros** (Alto impacto, médio risco)
   - Adicionar try-catch em rotas críticas
   - Implementar fallbacks para falhas de API

## 🐛 Bugs Identificados

### Bug #001 - Avaliação Duplicada

**Descrição:** Durante teste funcional manual, identificou-se que é possível avaliar o mesmo filme múltiplas vezes rapidamente, causando inconsistência nos dados.

**Passos para Reproduzir:**
1. Acessar catálogo de filmes
2. Clicar rapidamente múltiplas vezes na mesma estrela
3. Verificar que múltiplas avaliações são registradas

**Impacto:** Médio - Afeta precisão das recomendações

**Status:** Identificado

**Solução Proposta:** Implementar debounce na função de avaliação e validação no backend para evitar duplicatas.

## ❌ Requisitos Não Atendidos

### RQNF11 - Relatório SonarQube Completo

**Status:** Parcialmente atendido

**Motivo:** SonarQube foi configurado localmente, mas não foi possível gerar relatório completo devido a limitações de licença da versão Community. O relatório apresentado é baseado em análise manual e ferramentas de linting.

**Impacto:** Baixo - Análise de qualidade foi realizada com outras ferramentas

### RF08 - Sistema de Favoritos

**Status:** Não implementado

**Motivo:** Priorização focada no sistema de recomendações. Funcionalidade de favoritos foi considerada secundária para o MVP.

**Impacto:** Baixo - Não afeta funcionalidade principal

### RQNF Performance - Tempo de Resposta < 2s

**Status:** Parcialmente atendido

**Motivo:** Algoritmo de recomendação pode exceder 2 segundos com grande volume de dados. Otimizações de cache não foram implementadas no escopo atual.

**Impacto:** Médio - Pode afetar experiência do usuário

## 📝 Conclusão

O projeto CineMatch atende aos requisitos principais estabelecidos, fornecendo uma base sólida para um sistema de recomendação de filmes. As melhorias identificadas podem ser implementadas em iterações futuras para aprimorar performance, segurança e manutenibilidade. Gostaria de ter implementado mais testes porem não consegui realizar todos dentro do prazo estipulado.

