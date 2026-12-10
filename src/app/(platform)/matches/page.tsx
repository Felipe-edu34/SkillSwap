/**
 * ============================================================================
 * PÁGINA DE SUGESTÕES DE MATCH ACADÊMICO (Rota: /matches)
 * Referência Pedagógica: Receitas 16, 19 e 23 (Server + Consumo API Própria)
 * ============================================================================
 * Server Component protegido que executa `computeMatchesForUser(user.id)` no
 * servidor, divide os resultados entre Reciprocidade Direta (A <-> B) e
 * Mentores Complementares por Área, e embute o inspetor `<MatchesApiVerifier />`.
 */

import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth";
import { computeMatchesForUser } from "@/lib/matching";
import MentorCard from "@/components/matches/MentorCard";
import MatchesApiVerifier from "@/components/matches/MatchesApiVerifier";
import InfoPopover from "@/components/ui/InfoPopover";
import {
  Sparkles,
  GraduationCap,
  BookOpen,
  PlusCircle,
  Compass,
} from "lucide-react";

export const metadata = {
  title: "Sugestões de Match Acadêmico",
};

export default async function MatchesPage() {
  // Extrai o estudante autenticado e calcula seu ranking de compatibilidade
  const user = await requireCurrentUser();
  const { userReady, userTeachSkills, userLearnSkills, matches } =
    await computeMatchesForUser(user.id);

  const myTeachOptions = userTeachSkills.map((s) => ({
    id: s.skillId,
    name: s.name,
  }));

  const directReciprocalMatches = matches.filter(
    (m) => m.matchType === "RECIPROCO_DIRETO"
  );
  const complementaryMatches = matches.filter(
    (m) => m.matchType !== "RECIPROCO_DIRETO"
  );

  return (
    <div className="space-y-7">
      {/* Resumo Compacto de Critérios do Usuário Logado */}
      <section
        aria-labelledby="matches-summary-heading"
        className="surface-glass-strong rounded-3xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-3.5">
          <div className="flex items-center gap-2">
            <h1
              id="matches-summary-heading"
              className="text-xl sm:text-2xl font-display font-bold text-ink"
            >
              Matches para {user.name.split(" ")[0]}
            </h1>
            <InfoPopover
              label="Como calculamos sua compatibilidade"
              title="Motor de Compatibilidade"
              align="left"
              compact
            >
              Prioriza pares com troca direta (você ensina o que o colega busca e
              vice-versa), afinidade interdisciplinar e proximidade no campus
              calculada via Haversine.
            </InfoPopover>
          </div>

          <Link href="/skills" className="btn-secondary text-xs py-2 px-4">
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            Competências
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-sage-soft/75 border border-sage-border flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-bold text-sage-ink shrink-0">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              Ensina:
            </span>
            {userTeachSkills.length > 0 ? (
              userTeachSkills.map((s) => (
                <span key={s.skillId} className="badge-teach py-0.5">
                  {s.name}
                </span>
              ))
            ) : (
              <span className="text-ink-muted italic">Não cadastrado</span>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-brand-soft/75 border border-brand-border flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-bold text-brand-ink shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Aprende:
            </span>
            {userLearnSkills.length > 0 ? (
              userLearnSkills.map((s) => (
                <span key={s.skillId} className="badge-learn py-0.5">
                  {s.name}
                </span>
              ))
            ) : (
              <span className="text-ink-muted italic">Não cadastrado</span>
            )}
          </div>
        </div>
      </section>

      {/* Verificador Client-Side da API Própria GET /api/matches */}
      <MatchesApiVerifier />

      {/* Empty State Guiado caso o estudante ainda não tenha cadastrado habilidades */}
      {!userReady ? (
        <div className="academic-card rounded-3xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-soft border border-amber-border text-amber-ink flex items-center justify-center mx-auto">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-display font-bold text-ink">
              Complete suas competências
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary">
              Cadastre ao menos 1 habilidade de ensino e 1 de aprendizado para
              liberar sugestões.
            </p>
          </div>
          <Link href="/skills" className="btn-primary text-xs">
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            Cadastrar Agora
          </Link>
        </div>
      ) : matches.length === 0 ? (
        <div className="academic-card rounded-3xl p-10 text-center space-y-4">
          <h2 className="text-lg font-display font-bold text-ink">
            Nenhum par encontrado ainda
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary max-w-md mx-auto">
            Explore o catálogo ou adicione novas áreas ao seu portfólio.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/discover" className="btn-primary text-xs">
              <Compass className="w-4 h-4" aria-hidden="true" />
              Explorar Catálogo
            </Link>
            <Link href="/skills" className="btn-secondary text-xs">
              Editar Competências
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-9">
          {/* Seção 1: Matches Diretos Recíprocos */}
          {directReciprocalMatches.length > 0 && (
            <section
              aria-labelledby="direct-matches-heading"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge pb-3">
                <div className="flex items-center gap-2">
                  <h2
                    id="direct-matches-heading"
                    className="text-lg sm:text-xl font-display font-bold text-ink"
                  >
                    Reciprocidade Exata
                  </h2>
                  <InfoPopover
                    label="Sobre reciprocidade exata"
                    title="Match Direto (A ↔ B)"
                    align="left"
                    compact
                  >
                    Pares onde você domina exatamente o tema que o outro
                    estudante procura aprender e vice-versa.
                  </InfoPopover>
                </div>
                <span className="badge-teach tabular-nums">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {directReciprocalMatches.length}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {directReciprocalMatches.map((m) => (
                  <MentorCard
                    key={m.userId}
                    userId={m.userId}
                    name={m.name}
                    institutionOrArea={m.institutionOrArea}
                    city={m.city}
                    bio={m.bio}
                    teachSkills={m.teachSkills}
                    learnSkills={m.learnSkills}
                    averageRating={m.averageRating}
                    reviewsCount={m.reviewsCount}
                    completedExchangesCount={m.completedExchangesCount}
                    distanceKm={m.distanceKm}
                    score={m.score}
                    matchType={m.matchType}
                    matchTypeLabel={m.matchTypeLabel}
                    headline={m.headline}
                    reasons={m.reasons}
                    suggestedOfferedSkillId={m.suggestedOfferedSkill?.id}
                    suggestedRequestedSkillId={m.suggestedRequestedSkill?.id}
                    isAuthenticated={true}
                    myTeachSkills={myTeachOptions}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Seção 2: Matches Complementares */}
          {complementaryMatches.length > 0 && (
            <section
              aria-labelledby="complementary-matches-heading"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge pb-3">
                <div className="flex items-center gap-2">
                  <h2
                    id="complementary-matches-heading"
                    className="text-lg sm:text-xl font-display font-bold text-ink"
                  >
                    Mentores Complementares
                  </h2>
                  <InfoPopover
                    label="Sobre mentores complementares"
                    title="Sinergia Interdisciplinar"
                    align="left"
                    compact
                  >
                    Colegas com afinidade de área acadêmica ou correspondência
                    parcial de interesses.
                  </InfoPopover>
                </div>
                <span className="badge-learn tabular-nums">
                  {complementaryMatches.length}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {complementaryMatches.map((m) => (
                  <MentorCard
                    key={m.userId}
                    userId={m.userId}
                    name={m.name}
                    institutionOrArea={m.institutionOrArea}
                    city={m.city}
                    bio={m.bio}
                    teachSkills={m.teachSkills}
                    learnSkills={m.learnSkills}
                    averageRating={m.averageRating}
                    reviewsCount={m.reviewsCount}
                    completedExchangesCount={m.completedExchangesCount}
                    distanceKm={m.distanceKm}
                    score={m.score}
                    matchType={m.matchType}
                    matchTypeLabel={m.matchTypeLabel}
                    headline={m.headline}
                    reasons={m.reasons}
                    suggestedOfferedSkillId={m.suggestedOfferedSkill?.id}
                    suggestedRequestedSkillId={m.suggestedRequestedSkill?.id}
                    isAuthenticated={true}
                    myTeachSkills={myTeachOptions}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
