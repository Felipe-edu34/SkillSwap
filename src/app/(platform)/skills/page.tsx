import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import SkillForm from "@/components/skills/SkillForm";
import UserSkillCard from "@/components/skills/UserSkillCard";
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
  const user = await requireCurrentUser();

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
    <div className="space-y-8">
      <div className="space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">
          Gestão do Portfólio Acadêmico
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
          Minhas Competências de Ensino e Aprendizado
        </h1>
        <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
          Mantenha suas disciplinas atualizadas para que o motor de
          reciprocidade encontre colegas compatíveis com seu momento de estudo.
        </p>
      </div>

      {/* Banner de Status de Reciprocidade */}
      <div
        role="status"
        aria-live="polite"
        className={`rounded-3xl p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-xs ${
          isReadyForMatches
            ? "bg-olive-soft/75 border-olive-border"
            : "bg-ochre-soft/80 border-ochre-border"
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            aria-hidden="true"
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
              isReadyForMatches
                ? "bg-olive text-white"
                : "bg-ochre text-white"
            }`}
          >
            {isReadyForMatches ? (
              <Sparkles className="w-5 h-5" />
            ) : (
              <Info className="w-5 h-5" />
            )}
          </div>
          <div>
            <h2 className="text-base font-display font-bold text-ink">
              {isReadyForMatches
                ? "Portfólio apto para o Motor de Compatibilidade!"
                : "Complete seu perfil de reciprocidade"}
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary mt-1 leading-relaxed tabular-nums">
              {isReadyForMatches
                ? `Você cadastrou ${teachSkills.length} competência(s) de ensino e ${learnSkills.length} de aprendizado. O algoritmo já pode calcular seus pares recíprocos.`
                : "Cadastre ao menos uma habilidade que você domina (Ensina) e uma que deseja aprender para liberar sugestões completas de troca."}
            </p>
          </div>
        </div>

        {isReadyForMatches && (
          <Link href="/matches" className="btn-primary shrink-0 text-xs">
            Ver Meus Matches
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Formulário CRUD via Server Action */}
      <SkillForm catalogSkills={catalogSkills} />

      {/* Duas Colunas Semânticas: O que Ensino vs O que Quero Aprender */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Coluna 1: Competências que Ensino (Oliva) */}
        <section aria-labelledby="teach-skills-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-edge pb-3.5">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-2xl bg-olive-soft border border-olive-border text-olive-ink flex items-center justify-center"
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h2
                  id="teach-skills-heading"
                  className="text-base sm:text-lg font-display font-bold text-ink"
                >
                  Pode Ensinar (Mentoria)
                </h2>
                <p className="text-xs text-ink-muted">
                  Disciplinas e temas que você compartilha com colegas
                </p>
              </div>
            </div>
            <span className="badge-teach tabular-nums">{teachSkills.length}</span>
          </div>

          {teachSkills.length === 0 ? (
            <div className="academic-card rounded-2xl p-8 text-center space-y-2 border-dashed border-edge-strong/50">
              <p className="text-sm font-semibold text-ink">
                Nenhuma habilidade de ensino cadastrada
              </p>
              <p className="text-xs text-ink-secondary max-w-sm mx-auto leading-relaxed">
                Adicione acima ao menos uma disciplina ou ferramenta que você
                domina para oferecer em troca de mentoria.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {teachSkills.map((item) => (
                <UserSkillCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>

        {/* Coluna 2: Competências que Quero Aprender (Terracota) */}
        <section aria-labelledby="learn-skills-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-edge pb-3.5">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-2xl bg-terracotta-soft border border-terracotta-border text-terracotta-ink flex items-center justify-center"
              >
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h2
                  id="learn-skills-heading"
                  className="text-base sm:text-lg font-display font-bold text-ink"
                >
                  Quer Aprender (Objetivos)
                </h2>
                <p className="text-xs text-ink-muted">
                  Conhecimentos que você busca desenvolver
                </p>
              </div>
            </div>
            <span className="badge-learn tabular-nums">{learnSkills.length}</span>
          </div>

          {learnSkills.length === 0 ? (
            <div className="academic-card rounded-2xl p-8 text-center space-y-2 border-dashed border-edge-strong/50">
              <p className="text-sm font-semibold text-ink">
                Nenhum objetivo de aprendizado registrado
              </p>
              <p className="text-xs text-ink-secondary max-w-sm mx-auto leading-relaxed">
                Selecione &ldquo;Quero Aprender&rdquo; no formulário acima para
                indicar quais disciplinas você procura na rede.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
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
