/**
 * ============================================================================
 * PÁGINA DE COMPETÊNCIAS — CRUD COMPLETO (Rota: /skills)
 * Referência Pedagógica: Receitas 13, 14, 20 (Server Actions) e 22 (Banco)
 * ============================================================================
 * Server Component protegido (`requireCurrentUser`) que lê as habilidades
 * cadastradas do estudante (`UserSkill`) e o catálogo global (`Skill`) no
 * PostgreSQL, exibindo `<SkillForm />` (Create) e `<UserSkillCard />` (Update/Delete).
 */

import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import SkillForm from "@/components/skills/SkillForm";
import UserSkillCard from "@/components/skills/UserSkillCard";
import InfoPopover from "@/components/ui/InfoPopover";
import {
  GraduationCap,
  BookOpen,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react";

export const metadata = {
  title: "Minhas Competências Acadêmicas",
};

export default async function SkillsPage() {
  // Garante usuário autenticado a partir do cookie JWT HttpOnly no servidor
  const user = await requireCurrentUser();

  // Busca paralela no PostgreSQL (Read do CRUD)
  const [userSkills, catalogSkills] = await Promise.all([
    prisma.userSkill.findMany({
      where: { userId: user.id },
      include: { skill: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.skill.findMany({
      select: { id: true, name: true, category: true },
      orderBy: { name: "asc" },
    }),
  ]);

  const teachSkills = userSkills.filter((us) => us.type === "TEACH");
  const learnSkills = userSkills.filter((us) => us.type === "LEARN");

  const isReadyForMatches = teachSkills.length > 0 && learnSkills.length > 0;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
            Portfólio de Competências
          </h1>
          <InfoPopover
            label="Como funciona o portfólio"
            title="Reciprocidade"
            align="left"
            compact
          >
            Cadastre o que domina para ensinar e o que deseja aprender. Com ao
            menos 1 competência em cada coluna, o motor de match sugere pares
            ideais.
          </InfoPopover>
        </div>

        {/* Status Compacto de Reciprocidade */}
        <div
          role="status"
          aria-live="polite"
          className={`inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-semibold ${
            isReadyForMatches
              ? "bg-sage-soft border-sage-border text-sage-ink"
              : "bg-amber-soft border-amber-border text-amber-ink"
          }`}
        >
          {isReadyForMatches ? (
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span className="tabular-nums">
            {teachSkills.length} ensina • {learnSkills.length} aprende
          </span>
          {isReadyForMatches ? (
            <Link
              href="/matches"
              className="inline-flex items-center gap-1 underline font-bold ml-1"
            >
              Ver Matches
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <InfoPopover
              label="O que falta para liberar os matches"
              title="Complete seu perfil"
              compact
            >
              Adicione ao menos 1 habilidade em &ldquo;Posso Ensinar&rdquo; e 1 em
              &ldquo;Quero Aprender&rdquo; para ativar sugestões de reciprocidade.
            </InfoPopover>
          )}
        </div>
      </div>

      {/* Formulário CRUD via Server Action */}
      <SkillForm catalogSkills={catalogSkills} />

      {/* Duas Colunas Semânticas: O que Ensino vs O que Quero Aprender */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {/* Coluna 1: Competências que Ensino (Sage) */}
        <section aria-labelledby="teach-skills-heading" className="space-y-3.5">
          <div className="flex items-center justify-between border-b border-edge pb-3">
            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink flex items-center justify-center"
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <h2
                id="teach-skills-heading"
                className="text-base sm:text-lg font-display font-bold text-ink"
              >
                Pode Ensinar
              </h2>
            </div>
            <span className="badge-teach tabular-nums">{teachSkills.length}</span>
          </div>

          {teachSkills.length === 0 ? (
            <div className="academic-card rounded-2xl p-8 text-center space-y-1.5 border-dashed border-edge-strong/50">
              <p className="text-sm font-semibold text-ink">
                Nenhuma competência de ensino
              </p>
              <p className="text-xs text-ink-muted">
                Adicione acima uma disciplina que você domina.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {teachSkills.map((item) => (
                <UserSkillCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>

        {/* Coluna 2: Competências que Quero Aprender (Brand Blue) */}
        <section aria-labelledby="learn-skills-heading" className="space-y-3.5">
          <div className="flex items-center justify-between border-b border-edge pb-3">
            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-2xl bg-brand-soft border border-brand-border text-brand-ink flex items-center justify-center"
              >
                <BookOpen className="w-4 h-4" />
              </div>
              <h2
                id="learn-skills-heading"
                className="text-base sm:text-lg font-display font-bold text-ink"
              >
                Quer Aprender
              </h2>
            </div>
            <span className="badge-learn tabular-nums">{learnSkills.length}</span>
          </div>

          {learnSkills.length === 0 ? (
            <div className="academic-card rounded-2xl p-8 text-center space-y-1.5 border-dashed border-edge-strong/50">
              <p className="text-sm font-semibold text-ink">
                Nenhum objetivo registrado
              </p>
              <p className="text-xs text-ink-muted">
                Selecione &ldquo;Quero Aprender&rdquo; acima para adicionar.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {learnSkills.map((item) => (
                <UserSkillCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
