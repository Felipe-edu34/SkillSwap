# 🤖 Registro de Interações com a IA (Prompts do Desenvolvimento)

Este documento registra as interações e prompts utilizados no desenvolvimento assistido por Inteligência Artificial do projeto **SkillSwap — Rede Acadêmica de Troca de Conhecimentos**, documentando como a arquitetura, os requisitos das **Receitas 13 a 23**, o banco de dados, as funcionalidades e o versionamento foram planejados e construídos de forma incremental em **4 fases**.

---

## 📋 Visão Geral da Metodologia com IA

O projeto foi conduzido por meio de **engenharia de prompt estruturada e entrega iterativa por fases**, garantindo controle arquitetural e validação a cada marco:
1. **Especificação inicial completa** (requisitos técnicos, direção visual acadêmica, regras de negócio, modelagem relacional e divisão em 4 fases).
2. **Execução faseada** (Fase 1 → Fase 2 → Alinhamento às Receitas 13–23 → Fase 3 → Fase 4).
3. **Documentação de código, execução/depuração real e versionamento modular** em commits semânticos.

---

## 🧭 Histórico Detalhado dos Prompts e Entregas

### Interação 1 — Prompt Inicial: Arquitetura Completa e Entrega da Fase 1 (Fundação & Dados)

**Objetivo:** Definir toda a arquitetura do SkillSwap, a identidade visual acadêmica, o modelo relacional PostgreSQL/Prisma, a máquina de 6 estados e iniciar a construção pela **Fase 1**.

**Prompt utilizado:**
> Atue como um Arquiteto Full-Stack Sênior e Product Designer especialista em Next.js (App Router), TypeScript, Tailwind CSS e PostgreSQL. Sua tarefa é planejar e construir a base completa, funcional e bem acabada do projeto **SkillSwap — Rede de Troca de Conhecimentos**, uma plataforma acadêmica e colaborativa onde pessoas trocam conhecimentos sem usar dinheiro.
>
> **1. Contexto e Requisitos Técnicos Obrigatórios**
> - **App Router completo:** layouts aninhados (`layout.tsx`), rotas estáticas e dinâmicas (`[id]`), e arquivos especiais `loading.tsx` (skeletons), `error.tsx` e `not-found.tsx`.
> - **Fronteira Server vs. Client Components:** páginas e buscas no banco ficam em Server Components; `"use client"` isolado apenas em formulários interativos, filtros dinâmicos, geolocalização e controles de calendário.
> - **Filtros via URL (`searchParams`):** busca e filtragem reativas pelo servidor em `/discover`.
> - **Server Actions (`"use server"`):** todas as mutações de CRUD (habilidades, trocas, status, encontros e avaliações) validadas com **Zod**, usando `useActionState` / `useFormStatus` e `revalidatePath`.
> - **API própria (Route Handlers em `src/app/api/...`):** endpoints REST JSON para o motor de compatibilidade (`/api/matches`), consulta de habilidades/usuários e integração/exportação do Google Calendar.
> - **Banco de Dados Relacional:** PostgreSQL + Prisma ORM (compatível com Docker local e Supabase via `DATABASE_URL`).
> - **Autenticação e Segurança:** cadastro, login e logout com hash de senha (`bcryptjs`), sessão via JWT em cookie `HttpOnly` e `middleware.ts` protegendo rotas privadas. Nunca confiar em `userId` enviado pelo cliente.
>
> **2. Direção Visual e UI/UX — Estética Acadêmica / Plataforma de Estudos**
> - Paleta limpa (`bg-slate-50`, cards `bg-white` com `border-slate-200`, primária `indigo-900`, semântica `emerald-700` para "Ensina"/concluído, `indigo-700` para "Quer Aprender" e `amber-600` para alertas/avaliações).
> - Tipografia editorial: **Source Serif 4** para títulos + **Inter** para interface e textos via `next/font/google`.
> - Sidebar limpa em desktop (drawer em mobile), fichas de mentoria, perfil como histórico acadêmico e stepper pedagógico de 6 estados.
>
> **3. Regras de Negócio e Máquina de Estados (`ExchangeStatus`)**
> - Cenário obrigatório no seed: **Felipe** ensina **Python** e quer aprender **Inglês**; **Maria** ensina **Inglês** e quer aprender **Programação / Python**.
> - Progressão estrita em 6 estados centralizada em `src/lib/exchange-state.ts`: `SOLICITACAO_ENVIADA` → `AGUARDANDO_ACEITE` → `CONFIRMADA` → `EM_ANDAMENTO` → `CONCLUIDA` → `AVALIADA`.
>
> **4. Stack & Modelagem do Banco (`prisma/schema.prisma`)**
> - Entidades `User`, `Skill`, `UserSkill`, `Exchange`, `Meeting` e `Review` + `prisma/seed.ts` com Felipe, Maria e mais 4 mentores.
>
> **5. Execução em 4 Fases**
> - **Fase 1:** Fundação & Dados (`package.json`, `.env.example`, `docker-compose.yml`, `layout.tsx`, `globals.css`, `prisma/schema.prisma`, `prisma/seed.ts`, `src/lib/prisma.ts`).
> - **Fase 2:** Autenticação, Shell Visual & CRUD de Habilidades.
> - **Fase 3:** Motor de Match & Descoberta.
> - **Fase 4:** Fluxo de Trocas, Avaliações & Agenda.
>
> Comece agora entregando a **Fase 1** completa e pronta para execução.

**Principais resultados gerados pela IA:**
- Estruturação da árvore de pastas completa do projeto.
- Configuração de `package.json`, `tsconfig.json` (`strict: true`), `tailwind.config.ts`, `postcss.config.mjs`, `next.config.mjs`, `.env.example` e `docker-compose.yml`.
- Modelagem completa em `prisma/schema.prisma`, seed realista em `prisma/seed.ts`, singleton `src/lib/prisma.ts` e schemas Zod em `src/lib/validators.ts`.
- Identidade visual acadêmica em `src/app/globals.css`, `src/app/layout.tsx` (Source Serif 4 + Inter) e boundaries `loading.tsx`, `error.tsx` e `not-found.tsx`.

---

### Interação 2 — Avanço para a Fase 2 (Autenticação, Shell Visual & CRUD de Habilidades)

**Prompt utilizado:**
> fase 2

**Principais resultados gerados pela IA:**
- Implementação da autenticação com JWT `HS256` via `jose` em cookie `HttpOnly` (`src/lib/auth.ts`), proteção de rotas no Edge Runtime (`middleware.ts`) e Server Actions de sessão (`src/actions/auth.ts`).
- Criação das Server Actions de CRUD completo de competências (`src/actions/skills.ts`).
- Construção do shell acadêmico com layout aninhado (`src/app/(platform)/layout.tsx`), barra lateral responsiva (`Sidebar.tsx`) e barra superior contextual (`Topbar.tsx`).
- Implementação da Landing Page institucional (`src/app/page.tsx`) e das telas `/login` e `/register`.

---

### Interação 3 — Alinhamento Explícito às Receitas 13 a 23 da Disciplina

**Objetivo:** Garantir aderência literal às convenções e técnicas ensinadas nas Receitas 13 a 23 do curso de Programação Web.

**Prompt utilizado:**


> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-13
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-14
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-15
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-16
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-17
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-18
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-19
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-20
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-21
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-22
> https://escritos.fabricio10.chatgpt.site/ensino/web/receita-23
>
>Confira se tudo que foi pedido no primeiro prompt esta de acordo com essas receitas que o professor passou


**Principais resultados gerados pela IA:**
- Leitura e incorporação de todos os padrões específicos das receitas no plano de implementação:
  - Uso de `<Form action="/discover">` de `next/form` (**Receita 17**) integrado ao `await searchParams` (**Receita 16**).
  - Uso de `GET(request)` + `Response.json()` nos Route Handlers (**Receita 19**) com componente client-side consumindo via `fetch()` + `useState` (**Receitas 18 e 23**).
  - Uso de `await params`, `generateStaticParams()`, `loading.tsx` (UI Streaming) e `revalidatePath()` em `/profiles/[id]` (**Receita 21**).
- Finalização da Fase 2 com a tela `/skills` e os componentes `SkillForm.tsx` e `UserSkillCard.tsx`.

---

### Interação 4 — Avanço para a Fase 3 (Motor de Match & Descoberta)

**Prompt utilizado:**
> fase 3

**Principais resultados gerados pela IA:**
- Implementação da Fórmula de Haversine e bônus de proximidade em `src/lib/geolocation.ts`.
- Implementação do algoritmo de compatibilidade (`computeMatchesForUser`) em `src/lib/matching.ts`, pontuando reciprocidade direta, sinergia por categoria e proximidade no campus.
- Criação dos endpoints REST `GET /api/matches` e `GET /api/skills`, além do inspetor client-side `MatchesApiVerifier.tsx`.
- Construção das páginas `/matches`, `/discover` (com `<Form>` via `searchParams`) e `/profiles/[id]` (com `generateStaticParams`, `loading.tsx`, `not-found.tsx` e Histórico de Aprendizagem).
- Antecipação de `src/lib/exchange-state.ts`, `src/actions/exchanges.ts` e `ProposeExchangeModal.tsx` para permitir propor trocas diretamente nos cards de mentores.

---

### Interação 5 — Avanço para a Fase 4 (Fluxo de Trocas, Avaliações & Agenda)

**Prompt utilizado:**
> fase 4

**Principais resultados gerados pela IA:**
- Implementação de `src/lib/google-calendar.ts` (integração híbrida OAuth2 Google Calendar API v3 + Deep Link direto + gerador universal `.ics` RFC 5545).
- Criação da rota dinâmica `GET /api/calendar/[meetingId]/ics` para download de arquivos `.ics`.
- Criação das Server Actions `src/actions/reviews.ts` (transação atômica avaliando e promovendo para `AVALIADA`) e `src/actions/meetings.ts` (agendamento online/presencial).
- Construção da página `/exchanges` com `ExchangeStepper.tsx` (6 etapas numeradas), `ExchangeCard.tsx`, `ExchangesTabs.tsx` e `ReviewModal.tsx` (1 a 5 estrelas).
- Construção da página `/calendar` com `MeetingForm.tsx` (Browser Geolocation API + cálculo de distância Haversine em tempo real) e `MeetingCard.tsx`.

---

### Interação 6 — Execução, Resolução de Conflitos de Ambiente e Validação

**Prompt utilizado:**
> execue o projeto

**Ajustes técnicos realizados durante a execução:**
- **Resolução de dependências (React 19):** atualização do Next.js no `package.json` de `15.0.3` para `^15.1.6` e inclusão explícita de `autoprefixer` para compatibilidade limpa com React 19.
- **Resolução de conflito de porta do PostgreSQL:** a porta local `5432` já estava alocada na máquina; o mapeamento em `docker-compose.yml`, `.env` e `.env.example` foi ajustado para `5433:5432`.
- **Sincronização e validação:** execução bem-sucedida de `npm install`, `docker compose up -d`, `npm run db:push`, `npm run db:seed` e inicialização do servidor Next.js em modo de desenvolvimento.

---

### Interação 7 — Organização do Histórico Git em Commits Modulares

**Prompt utilizado:**
> gere os commits, que fique bem dividido para cada arquivo e funções criadas

**Principais resultados gerados pela IA:**
- Criação do `.gitignore` excluindo `node_modules/`, `.next/` e `.env`.
- Separação lógica do código em commits semânticos (*Conventional Commits*), um por módulo/camada:
  1. `chore`: configuração base (Next.js, TypeScript, Tailwind, Docker)
  2. `feat(db)`: schema Prisma, singleton, validadores Zod e seed acadêmico
  3. `feat(ui)`: tema acadêmico, tipografia editorial, estados globais e landing page
  4. `feat(auth)`: autenticação JWT HttpOnly, middleware Edge e telas `/login` e `/register`
  5. `feat(layout)`: shell da plataforma (`Sidebar`, `Topbar` e `(platform)/layout.tsx`)
  6. `feat(skills)`: CRUD completo de competências via Server Actions
  7. `feat(matching)`: motor de compatibilidade, Haversine e APIs REST
  8. `feat(discover)`: páginas `/matches`, `/discover` e `/profiles/[id]`
  9. `feat(exchanges)`: máquina de 6 estados, stepper pedagógico e avaliações
  10. `feat(calendar)`: agenda, integração Google Calendar, rota `.ics` e documentação
  11. `docs(readme)`: detalhamento completo do `README.md`
