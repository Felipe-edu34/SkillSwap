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

---

### Interação 8 — Redesign Visual e Acessibilidade Universal (Paleta Terrosa, Glassmorphism & Tipografia Aberta)

**Objetivo:** Redesenhar integralmente a camada visual e interativa do SkillSwap com design system acessível (WCAG 2.2 AA/AAA), mantendo intactas todas as regras de negócio, rotas, Server Actions e Route Handlers.

**Prompt utilizado:**
> Atue como um Principal Product Designer e Design Engineer especialista em UI/UX moderno, design systems acessíveis (WCAG 2.2 AA/AAA) e Next.js (App Router + Tailwind CSS).
>
> Quero redesenhar completamente a camada visual e interativa do projeto **SkillSwap**, mantendo 100% intactas as regras de negócio, rotas, Server Actions, Route Handlers, `<Form>` de `next/form`, máquina de 6 estados de troca, cálculo de compatibilidade/Haversine e funcionalidades existentes.
>
> - **Direção Estética & Surface System:** Glassmorphism & blur contido (`backdrop-blur-md` / `backdrop-blur-xl`) com fallbacks sólidos, cantos consistentes (`rounded-2xl`/`rounded-3xl`, `rounded-full`, `rounded-xl`) e animações suaves respeitando `@media (prefers-reduced-motion: reduce)`.
> - **Tipografia Legível:** `Inter` (`tabular-nums`) para UI/dados + fonte open-source (`Plus Jakarta Sans` via `next/font/google`, SIL OFL) para títulos.
> - **Paleta de Cores em Tom Terroso:** fundos areia quente/espresso (`#F7F4EF` / `#181512`), primária terracota (`#9A431E` / `#B4532A`), apoio oliva (`#4D6A53`) e ocre (`#A87428`).
> - **Acessibilidade Universal (Visual, Motora, Auditiva e Cognitiva):** contraste WCAG AA/AAA, nunca depender apenas de cor (ícones + rótulos), landmarks semânticos, `skip-link`, alvos mínimos `44x44px`, `Esc` e focus trap em modais, `aria-live` e suporte a zoom 200%.

**Principais resultados gerados pela IA:**
- Atualização de `tailwind.config.ts`, `src/app/globals.css` e `src/app/layout.tsx` com tokens terrosos (Light e Dark Espresso), fontes `Inter` + `Plus Jakarta Sans`, `.skip-link`, fallbacks `@supports not (backdrop-filter)` / `prefers-reduced-transparency` e `@media (prefers-reduced-motion: reduce)`.
- Criação do componente `src/components/layout/ThemeToggle.tsx` com persistência em `localStorage`.
- Redesign completo de `/`, `/login`, `/register`, `Sidebar.tsx`, `Topbar.tsx`, `/skills` (`SkillForm.tsx`, `UserSkillCard.tsx`), `/matches`, `/discover` (`DiscoverFilters.tsx`, `MentorCard.tsx`, `ProposeExchangeModal.tsx`), `/profiles/[id]`, `/exchanges` (`ExchangesTabs.tsx`, `ExchangeStepper.tsx`, `ExchangeCard.tsx`, `ReviewModal.tsx`), `/calendar` (`MeetingForm.tsx`, `MeetingCard.tsx`) e estados globais `loading.tsx`/`error.tsx`/`not-found.tsx`.
- Implementação de indicadores não cromáticos de nível (`SignalLow`, `SignalMedium`, `SignalHigh`), padrão WAI-ARIA Tabs/Radiogroup, modais acessíveis com focus trap e validações limpas com `npx tsc --noEmit` e `npm run build`.

---

### Interação 9 — Versionamento do Redesign em Nova Branch (Git Flow & Conventional Commits)

**Prompt utilizado:**
> faça os commits das alterações para uma nova branch, seguindo git flow e conventional commits

**Principais resultados gerados pela IA:**
- Criação da branch `feature/ui-redesign-terroso` a partir de `main`.
- Separação das alterações em 7 commits semânticos seguindo *Conventional Commits*:
  1. `11bafb9` — `feat(design-system): configurar paleta terrosa, tipografia Inter/Plus Jakarta Sans, glassmorphism e acessibilidade`
  2. `f736e43` — `feat(layout): redesenhar shell da plataforma (Sidebar, Topbar) e estados globais de feedback`
  3. `d184f09` — `feat(auth): redesenhar landing page e fluxos de login e cadastro com acessibilidade`
  4. `fa45f9f` — `feat(skills): redesenhar portfolio de competencias e formularios com indicadores nao cromaticos`
  5. `122eaa9` — `feat(discover): redesenhar matches, catalogo com filtros glassmorphism, MentorCard e perfis`
  6. `984bcaa` — `feat(exchanges): redesenhar painel de trocas, abas WAI-ARIA, stepper de 6 etapas e modal de avaliacao`
  7. `6bb3e60` — `feat(calendar): redesenhar agenda academica, formulario de sessao e cards de encontro`

---

### Interação 10 — Evolução do Design System: Paleta Calma Azul/Verde para Estudos, Minimalismo & Revelação Progressiva (`hover` + `(i)`)

**Objetivo:** Migrar o design system para uma paleta calma de azul e verde propícia aos estudos, reduzir drasticamente o texto fixo na tela priorizando ícones expressivos e mover detalhes secundários para revelação sob demanda via `hover` / `focus` e ícone de informação `(i)`.

**Prompt utilizado:**
> Atue como um Principal Product Designer e Design Engineer especialista em UI/UX moderno, design systems acessíveis (WCAG 2.2 AA/AAA) e Next.js (App Router + Tailwind CSS).
>
> Quero redesenhar a camada visual e interativa do projeto **SkillSwap**, mantendo 100% intactas as regras de negócio, rotas, Server Actions, Route Handlers, `<Form>` de `next/form`, máquina de 6 estados de troca, cálculo de compatibilidade/Haversine e funcionalidades existentes.
>
> - **Paleta de Cores Receptiva para Estudos (Azul e/ou Verde):** fundos claros azul-gelo / verde-névoa (`#F4F8F7`) e modo escuro azul-ardósia/verde-profundo (`#10191D` / `#162226`), primária azul petróleo sereno (`#1D5B79`), apoio verde acadêmico/sálvia (`#1B6B5A`) e bordas sutis (`#D6E2E0`).
> - **Minimalismo, Prioridade a Ícones e Informação Sob Demanda (`hover` + `i`):** menos texto na tela, priorização de ícones expressivos e revelação progressiva (tooltip/popover no `hover`, `focus` e clique no botão `(i)` para toque/mobile) para explicações, bios, ementas, critérios de match, mensagens de proposta e etapas.
> - **Estética Moderna, Tipografia e Acessibilidade Universal:** `backdrop-blur`, cantos arredondados, animações suaves (`prefers-reduced-motion`), `Inter` + `Plus Jakarta Sans`, WCAG 2.2 AA/AAA com `aria-expanded`, `aria-controls` e fechamento por `Esc`.

**Principais resultados gerados pela IA:**
- Migração dos tokens em `tailwind.config.ts` e `src/app/globals.css` para a paleta calma Azul & Verde (`brand`, `sage`, `amber`, `mist`, `canvas`, `surface`) nos modos claro (`#F4F8F7`) e escuro (`#10191D`).
- Criação da primitiva acessível `src/components/ui/InfoPopover.tsx` com suporte simultâneo a `hover`, `focus`, clique/toque, `Esc` para fechar, `aria-expanded`, `aria-controls` e superfície glassmorphism.
- Refatoração minimalista com revelação progressiva em `Topbar.tsx`, `Sidebar.tsx`, `/`, `/login`, `/register`, `/skills` (`UserSkillCard`, `SkillForm`), `/matches`, `/discover` (`MentorCard` com bios e razões de match sob `(i)`), `/profiles/[id]`, `/exchanges` (`ExchangeStepper` com descrições das 6 etapas sob `(i)` e `ExchangeCard` com mensagem da proposta sob popover) e `/calendar`.
- Validação completa com `npx tsc --noEmit` e `npm run build` (19/19 rotas geradas sem alterações em lógica de negócio).

---

### Interação 11 — Commits da Paleta Azul/Verde e Renomeação da Branch para `ui-redesign`

**Prompt utilizado:**
> faça os commits e troque o nome da branch para "ui-redesign"

**Principais resultados gerados pela IA:**
- Renomeação da branch de trabalho para `ui-redesign`.
- Registro de 7 commits atômicos em *Conventional Commits*:
  1. `5e42f9a` — `feat(design-system): migrar tokens para paleta azul e verde e criar componente InfoPopover`
  2. `c84c933` — `feat(layout): atualizar shell e estados globais com paleta azul/verde e informacao sob demanda`
  3. `043f7a4` — `feat(auth): aplicar paleta azul/verde, minimalismo e popovers informativos na landing e auth`
  4. `75158f3` — `feat(skills): simplificar portfolio de competencias com ementas sob demanda`
  5. `55c5326` — `feat(discover): aplicar paleta azul/verde, icones e revelacao progressiva em matches, catalogo e perfis`
  6. `3c05675` — `feat(exchanges): simplificar painel de trocas, stepper de 6 etapas e avaliacoes com popovers`
  7. `0ecead4` — `feat(calendar): atualizar agenda academica com paleta azul/verde e detalhes sob demanda`

---

### Interação 12 — Comentários em 100% do Código, Refinamento de UX em `/matches` e Integração Supabase + Vercel

**Prompts utilizados:**
> tem algumas paginas que nao tem os comentarios que eu pedi / tem alguns arquivos que nao tem os comentarios

> essa parte de consulta nao precisa tem a fontr do arquivo voce nao acha, mude isso ai

> gostaria de intregar esses sistema ao supabase para colocar ele online e conseguir acessar o banco de dados / o site ja esta no versel faça as altereçoes e depois os commits para mandar para o git hub e atualizar la

**Principais resultados gerados pela IA:**
- **Documentação interna completa:** auditoria e adição de cabeçalhos e comentários didáticos em português nos 44 arquivos `.ts`/`.tsx` restantes (cobrindo 100% da base de código com referências às Receitas 13 a 23).
- **Refinamento de UX em `/matches` (`MatchesApiVerifier.tsx`):** substituição dos rótulos técnicos de desenvolvedor (`Endpoint GET /api/matches` / `Consultar JSON`) por um controle voltado ao estudante (**"Filtrar por compatibilidade"** com links diretos aos perfis), preservando integralmente o consumo client-side via `fetch('/api/matches?minScore=...')` (Receita 23).
- **Integração com Supabase Cloud & Deploy na Vercel:** configuração de `directUrl = env("DIRECT_URL")` em `prisma/schema.prisma` (suporte oficial ao Supavisor Transaction Pooler na porta `6543` + Session Pooler na porta `5432`), atualização do `.env.example` e criação de `prisma/supabase_init.sql` para inicialização completa das tabelas e do seed direto pelo SQL Editor do Supabase (via HTTPS `443`, contornando bloqueios de firewall em redes restritas).
