-- ============================================================================
-- SCRIPT COMPLETO DE INICIALIZAÇÃO NO SUPABASE (SQL EDITOR — VIA HTTPS 443)
-- ============================================================================
-- Use este script direto no painel do Supabase (SQL Editor -> New Query -> Run)
-- caso sua rede Wi-Fi (ex.: Wi-Fi universitário / eduroam) bloqueie conexões
-- externas nas portas TCP 5432 e 6543 do PostgreSQL.
-- Ele cria todos os Enums, as 6 Tabelas, Índices, Chaves Estrangeiras e já
-- popula o Seed Acadêmico (Felipe, Maria + 4 mentores, senha padrão: 123456).
-- ============================================================================

BEGIN;

-- Limpeza opcional caso rode mais de uma vez
DROP TABLE IF EXISTS "Review" CASCADE;
DROP TABLE IF EXISTS "Meeting" CASCADE;
DROP TABLE IF EXISTS "Exchange" CASCADE;
DROP TABLE IF EXISTS "UserSkill" CASCADE;
DROP TABLE IF EXISTS "Skill" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;
DROP TYPE IF EXISTS "MeetingMode" CASCADE;
DROP TYPE IF EXISTS "ExchangeStatus" CASCADE;
DROP TYPE IF EXISTS "ProficiencyLevel" CASCADE;
DROP TYPE IF EXISTS "SkillRelationType" CASCADE;

-- 1. Enums
CREATE TYPE "SkillRelationType" AS ENUM ('TEACH', 'LEARN');
CREATE TYPE "ProficiencyLevel" AS ENUM ('INICIANTE', 'INTERMEDIARIO', 'AVANCADO');
CREATE TYPE "ExchangeStatus" AS ENUM (
  'SOLICITACAO_ENVIADA',
  'AGUARDANDO_ACEITE',
  'CONFIRMADA',
  'EM_ANDAMENTO',
  'CONCLUIDA',
  'AVALIADA'
);
CREATE TYPE "MeetingMode" AS ENUM ('ONLINE', 'PRESENCIAL');

-- 2. Tabelas
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "bio" TEXT,
    "avatarUrl" TEXT,
    "institutionOrArea" TEXT,
    "city" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Skill" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Skill_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "UserSkill" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "type" "SkillRelationType" NOT NULL,
    "level" "ProficiencyLevel" NOT NULL DEFAULT 'INTERMEDIARIO',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "UserSkill_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Exchange" (
    "id" TEXT NOT NULL,
    "requesterId" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "offeredSkillId" TEXT NOT NULL,
    "requestedSkillId" TEXT NOT NULL,
    "status" "ExchangeStatus" NOT NULL DEFAULT 'SOLICITACAO_ENVIADA',
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Exchange_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Meeting" (
    "id" TEXT NOT NULL,
    "exchangeId" TEXT NOT NULL,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "durationMinutes" INTEGER NOT NULL DEFAULT 60,
    "mode" "MeetingMode" NOT NULL DEFAULT 'ONLINE',
    "locationName" TEXT,
    "meetingUrl" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "googleCalendarEventId" TEXT,
    "googleCalendarLink" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Meeting_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Review" (
    "id" TEXT NOT NULL,
    "exchangeId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "targetId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- 3. Índices e Constraints Únicas
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "User_city_idx" ON "User"("city");
CREATE INDEX "User_institutionOrArea_idx" ON "User"("institutionOrArea");

CREATE UNIQUE INDEX "Skill_name_key" ON "Skill"("name");
CREATE INDEX "Skill_category_idx" ON "Skill"("category");
CREATE INDEX "Skill_name_idx" ON "Skill"("name");

CREATE INDEX "UserSkill_userId_type_idx" ON "UserSkill"("userId", "type");
CREATE INDEX "UserSkill_skillId_type_idx" ON "UserSkill"("skillId", "type");
CREATE UNIQUE INDEX "UserSkill_userId_skillId_type_key" ON "UserSkill"("userId", "skillId", "type");

CREATE INDEX "Exchange_requesterId_status_idx" ON "Exchange"("requesterId", "status");
CREATE INDEX "Exchange_receiverId_status_idx" ON "Exchange"("receiverId", "status");
CREATE INDEX "Exchange_status_idx" ON "Exchange"("status");

CREATE INDEX "Meeting_exchangeId_idx" ON "Meeting"("exchangeId");
CREATE INDEX "Meeting_scheduledAt_idx" ON "Meeting"("scheduledAt");

CREATE INDEX "Review_targetId_idx" ON "Review"("targetId");
CREATE UNIQUE INDEX "Review_exchangeId_authorId_key" ON "Review"("exchangeId", "authorId");

-- 4. Chaves Estrangeiras
ALTER TABLE "UserSkill" ADD CONSTRAINT "UserSkill_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "UserSkill" ADD CONSTRAINT "UserSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Exchange" ADD CONSTRAINT "Exchange_requesterId_fkey" FOREIGN KEY ("requesterId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Exchange" ADD CONSTRAINT "Exchange_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Exchange" ADD CONSTRAINT "Exchange_offeredSkillId_fkey" FOREIGN KEY ("offeredSkillId") REFERENCES "Skill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Exchange" ADD CONSTRAINT "Exchange_requestedSkillId_fkey" FOREIGN KEY ("requestedSkillId") REFERENCES "Skill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Meeting" ADD CONSTRAINT "Meeting_exchangeId_fkey" FOREIGN KEY ("exchangeId") REFERENCES "Exchange"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Review" ADD CONSTRAINT "Review_exchangeId_fkey" FOREIGN KEY ("exchangeId") REFERENCES "Exchange"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Review" ADD CONSTRAINT "Review_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Review" ADD CONSTRAINT "Review_targetId_fkey" FOREIGN KEY ("targetId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- 5. População Inicial — Habilidades
INSERT INTO "Skill" ("id", "name", "category", "description") VALUES
  ('sk_python', 'Python', 'Programação', 'Desenvolvimento em Python, automação de scripts, estruturas de dados e análise científica com Pandas.'),
  ('sk_ingles', 'Inglês', 'Idiomas', 'Conversação acadêmica, leitura de artigos científicos (papers), escrita técnica e preparação para intercâmbio.'),
  ('sk_web', 'Programação Web', 'Programação', 'Fundamentos da web moderna, lógica de programação, APIs REST e arquitetura de aplicações.'),
  ('sk_calculo', 'Cálculo Diferencial e Integral', 'Matemática', 'Limites, derivadas, integrais e aplicações práticas em engenharia e ciências exatas.'),
  ('sk_ux', 'UX/UI Design', 'Design', 'Pesquisa com usuários, arquitetura da informação, wireframes, prototipação no Figma e sistemas de design.'),
  ('sk_espanhol', 'Espanhol', 'Idiomas', 'Fluência comunicativa, compreensão auditiva e gramática aplicada para contextos acadêmicos e profissionais.'),
  ('sk_sql', 'Banco de Dados SQL', 'Programação', 'Modelagem relacional, normalização, consultas complexas em PostgreSQL e otimização de índices.'),
  ('sk_estat', 'Estatística Aplicada', 'Matemática', 'Probabilidade, testes de hipótese, regressão linear e interpretação de dados quantitativos em pesquisas.'),
  ('sk_violao', 'Violão Clássico & Teoria Musical', 'Música', 'Leitura de partitura, harmonia funcional, postura instrumental e repertório erudito/popular.'),
  ('sk_redacao', 'Redação Acadêmica & ABNT', 'Humanidades', 'Estruturação de artigos científicos, TCC, citações, metodologia científica e revisão textual.');

-- 6. População Inicial — Estudantes & Mentores (Senha padrão para todos: 123456)
INSERT INTO "User" ("id", "name", "email", "passwordHash", "institutionOrArea", "city", "latitude", "longitude", "bio") VALUES
  ('usr_felipe', 'Felipe Eduardo', 'felipe@skillswap.edu.br', '$2a$10$wpxAH6T5dD9T6Pu.Nd6t9OOIZkZYYWcgYCjz5HPwNQuqQs6dklAMq', 'Sistemas de Informação — UFRN', 'Natal, RN', -5.8397, -35.1994, 'Estudante de Sistemas de Informação e monitor de algoritmos. Domino Python e Banco de Dados SQL, e busco aprimorar meu Inglês para leitura de artigos internacionais e apresentações.'),
  ('usr_maria', 'Maria Clara Vasconcelos', 'maria@skillswap.edu.br', '$2a$10$wpxAH6T5dD9T6Pu.Nd6t9OOIZkZYYWcgYCjz5HPwNQuqQs6dklAMq', 'Letras Inglês — UFRN', 'Natal, RN', -5.8365, -35.2031, 'Graduanda em Letras com certificação Cambridge C1 e pesquisadora em Linguística Computacional. Ensino Inglês conversacional e acadêmico e quero aprender Python para processar corpora textuais.'),
  ('usr_lucas', 'Lucas Andrade', 'lucas@skillswap.edu.br', '$2a$10$wpxAH6T5dD9T6Pu.Nd6t9OOIZkZYYWcgYCjz5HPwNQuqQs6dklAMq', 'Engenharia de Computação — UFPE', 'Recife, PE', -8.0553, -34.9511, 'Monitor de Cálculo Diferencial e Estatística há 4 semestres. Procuro colegas de Design para aprender UX/UI e melhorar a usabilidade dos meus projetos acadêmicos.'),
  ('usr_camila', 'Camila Borges', 'camila@skillswap.edu.br', '$2a$10$wpxAH6T5dD9T6Pu.Nd6t9OOIZkZYYWcgYCjz5HPwNQuqQs6dklAMq', 'Design Digital — UFC', 'Fortaleza, CE', -3.7458, -38.5736, 'Product Designer e pesquisadora de interfaces acessíveis. Ensino UX/UI Design no Figma e busco mentoria em Programação Web ou Cálculo/Estatística para análise quantitativa de pesquisas.'),
  ('usr_rafael', 'Rafael Mendoza', 'rafael@skillswap.edu.br', '$2a$10$wpxAH6T5dD9T6Pu.Nd6t9OOIZkZYYWcgYCjz5HPwNQuqQs6dklAMq', 'Relações Internacionais — UnB', 'Brasília, DF', -15.7633, -47.8704, 'Nativo em Espanhol e revisor de periódicos acadêmicos. Posso ajudar com Espanhol e Redação Acadêmica, e tenho grande interesse em aprender Banco de Dados SQL e análise de dados.'),
  ('usr_helena', 'Helena Duarte', 'helena@skillswap.edu.br', '$2a$10$wpxAH6T5dD9T6Pu.Nd6t9OOIZkZYYWcgYCjz5HPwNQuqQs6dklAMq', 'Ciência de Dados & Música — USP', 'São Paulo, SP', -23.5614, -46.7308, 'Pesquisadora em Estatística Aplicada e formada em Violão Clássico pelo conservatório. Adoro trocar conhecimentos interdisciplinares entre exatas, música e idiomas.');

-- 7. Vínculos de Competências (UserSkill)
INSERT INTO "UserSkill" ("id", "userId", "skillId", "type", "level", "notes") VALUES
  ('us_01', 'usr_felipe', 'sk_python', 'TEACH', 'AVANCADO', '3 anos de experiência com Python, estruturas de dados, FastAPI e automação.'),
  ('us_02', 'usr_felipe', 'sk_sql', 'TEACH', 'AVANCADO', 'Modelagem relacional, PostgreSQL, Prisma e otimização de queries.'),
  ('us_03', 'usr_felipe', 'sk_ingles', 'LEARN', 'INTERMEDIARIO', 'Foco em destravar conversação técnica e escrita de resumos (abstracts).'),
  ('us_04', 'usr_felipe', 'sk_ux', 'LEARN', 'INICIANTE', 'Quero aprender hierarquia visual e prototipação limpa para sistemas web.'),
  ('us_05', 'usr_maria', 'sk_ingles', 'TEACH', 'AVANCADO', 'Mentoria focada em conversação acadêmica, pronúncia e leitura crítica de papers.'),
  ('us_06', 'usr_maria', 'sk_redacao', 'TEACH', 'AVANCADO', 'Estruturação metodológica e revisão de artigos científicos.'),
  ('us_07', 'usr_maria', 'sk_python', 'LEARN', 'INICIANTE', 'Preciso aprender Python do zero para análise de textos em Linguística Computacional.'),
  ('us_08', 'usr_maria', 'sk_web', 'LEARN', 'INICIANTE', 'Interesse em compreender lógica de programação e páginas interativas.'),
  ('us_09', 'usr_lucas', 'sk_calculo', 'TEACH', 'AVANCADO', 'Resolução passo a passo de listas de Cálculo I e II.'),
  ('us_10', 'usr_lucas', 'sk_web', 'TEACH', 'INTERMEDIARIO', 'TypeScript, React e construção de APIs REST.'),
  ('us_11', 'usr_lucas', 'sk_ux', 'LEARN', 'INICIANTE', 'Busco fundamentos de design de interfaces e componentização no Figma.'),
  ('us_12', 'usr_lucas', 'sk_ingles', 'LEARN', 'INTERMEDIARIO', 'Prática semanal de conversação.'),
  ('us_13', 'usr_camila', 'sk_ux', 'TEACH', 'AVANCADO', 'Design Systems, acessibilidade WCAG, testes de usabilidade e Figma avançado.'),
  ('us_14', 'usr_camila', 'sk_web', 'LEARN', 'INICIANTE', 'Quero entender melhor a ponte entre design e implementação front-end.'),
  ('us_15', 'usr_camila', 'sk_python', 'LEARN', 'INICIANTE', 'Automação e análise de métricas de produto.'),
  ('us_16', 'usr_camila', 'sk_estat', 'LEARN', 'INICIANTE', 'Análise quantitativa de pesquisas com usuários.'),
  ('us_17', 'usr_rafael', 'sk_espanhol', 'TEACH', 'AVANCADO', 'Espanhol nativo com foco em conversação, DELE e leitura acadêmica.'),
  ('us_18', 'usr_rafael', 'sk_redacao', 'TEACH', 'AVANCADO', 'Metodologia de pesquisa e normas de publicação.'),
  ('us_19', 'usr_rafael', 'sk_sql', 'LEARN', 'INICIANTE', 'Consultas SQL para cruzar bases de dados de comércio exterior e políticas públicas.'),
  ('us_20', 'usr_helena', 'sk_estat', 'TEACH', 'AVANCADO', 'Modelagem estatística, inferência e interpretação de dados para TCC/Mestrado.'),
  ('us_21', 'usr_helena', 'sk_violao', 'TEACH', 'AVANCADO', 'Harmonia, leitura musical e técnica de mão direita/esquerda.'),
  ('us_22', 'usr_helena', 'sk_espanhol', 'LEARN', 'INICIANTE', 'Preparação para congresso latino-americano.'),
  ('us_23', 'usr_helena', 'sk_ingles', 'LEARN', 'INTERMEDIARIO', 'Apresentação oral de artigos em conferências.');

-- 8. Trocas nos Diferentes Estágios da Máquina de 6 Estados
INSERT INTO "Exchange" ("id", "requesterId", "receiverId", "offeredSkillId", "requestedSkillId", "status", "message", "updatedAt") VALUES
  ('ex_felipe_maria', 'usr_felipe', 'usr_maria', 'sk_python', 'sk_ingles', 'EM_ANDAMENTO', 'Olá Maria! Vi que você pesquisa Linguística Computacional na UFRN e quer aprender Python. Posso te ensinar desde a base até manipulação de textos, e em troca praticamos Inglês acadêmico!', CURRENT_TIMESTAMP),
  ('ex_camila_felipe', 'usr_camila', 'usr_felipe', 'sk_ux', 'sk_python', 'AGUARDANDO_ACEITE', 'Oi Felipe! Notei que você quer aprender UX/UI Design. Posso preparar 3 sessões práticas no Figma sobre hierarquia visual e design systems em troca de uma introdução prática a scripts em Python.', CURRENT_TIMESTAMP),
  ('ex_felipe_rafael', 'usr_felipe', 'usr_rafael', 'sk_sql', 'sk_redacao', 'CONCLUIDA', 'Olá Rafael! Podemos trocar uma mentoria de consultas SQL em PostgreSQL por uma revisão estrutural do meu artigo acadêmico?', CURRENT_TIMESTAMP),
  ('ex_lucas_felipe', 'usr_lucas', 'usr_felipe', 'sk_calculo', 'sk_sql', 'AVALIADA', 'Felipe, preciso estruturar o banco relacional do meu projeto de engenharia. Em troca, posso revisar os tópicos de derivadas e integrais aplicadas que você precisar.', CURRENT_TIMESTAMP),
  ('ex_helena_maria', 'usr_helena', 'usr_maria', 'sk_estat', 'sk_ingles', 'AVALIADA', 'Maria, tenho uma apresentação em inglês para uma conferência e posso te ensinar estatística descritiva aplicada a dados linguísticos!', CURRENT_TIMESTAMP);

-- 9. Encontros Agendados
INSERT INTO "Meeting" ("id", "exchangeId", "scheduledAt", "durationMinutes", "mode", "locationName", "meetingUrl", "latitude", "longitude") VALUES
  ('mt_01', 'ex_felipe_maria', CURRENT_TIMESTAMP + INTERVAL '1 day', 60, 'PRESENCIAL', 'Biblioteca Central Zila Mamede (UFRN) — Sala de Estudos 3', NULL, -5.8384, -35.1999),
  ('mt_02', 'ex_felipe_maria', CURRENT_TIMESTAMP + INTERVAL '4 days', 60, 'ONLINE', 'Sala Virtual Google Meet', 'https://meet.google.com/skw-pyen-edu', NULL, NULL);

-- 10. Avaliações Certificadas
INSERT INTO "Review" ("id", "exchangeId", "authorId", "targetId", "rating", "comment") VALUES
  ('rv_01', 'ex_lucas_felipe', 'usr_lucas', 'usr_felipe', 5, 'Didática impecável! O Felipe explicou normalização, chaves estrangeiras e índices no PostgreSQL com exemplos muito claros.'),
  ('rv_02', 'ex_lucas_felipe', 'usr_felipe', 'usr_lucas', 5, 'Excelente mentor de Cálculo. O Lucas tem muita paciência e organiza o raciocínio matemático de forma super intuitiva.'),
  ('rv_03', 'ex_helena_maria', 'usr_helena', 'usr_maria', 5, 'A Maria transformou minha apresentação acadêmica em inglês. Deu dicas valiosas de vocabulário formal e postura em conferências.'),
  ('rv_04', 'ex_helena_maria', 'usr_maria', 'usr_helena', 5, 'A Helena tornou os testes de hipótese muito acessíveis para minha pesquisa em Letras. Recomendo fortemente!');

COMMIT;
