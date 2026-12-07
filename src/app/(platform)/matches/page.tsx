import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth";
import { computeMatchesForUser } from "@/lib/matching";
import MentorCard from "@/components/matches/MentorCard";
import MatchesApiVerifier from "@/components/matches/MatchesApiVerifier";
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
    <div className="space-y-8">
      {/* Resumo de Critérios do Usuário Logado */}
      <section
        aria-labelledby="matches-summary-heading"
        className="surface-glass-strong rounded-3xl p-6 sm:p-7 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-edge pb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta-ink block">
              Algoritmo de Reciprocidade & Proximidade Haversine
            </span>
            <h1
              id="matches-summary-heading"
              className="text-2xl sm:text-3xl font-display font-bold text-ink mt-0.5"
            >
              Combinações Recomendadas para {user.name.split(" ")[0]}
            </h1>
          </div>

          <Link href="/skills" className="btn-secondary text-xs self-start">
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            Gerenciar Minhas Competências
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-olive-soft/75 border border-olive-border flex items-start gap-3">
            <GraduationCap
              className="w-4 h-4 text-olive-ink shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <span className="font-semibold text-olive-ink block mb-2">
                O que você oferece para ensinar:
              </span>
              {userTeachSkills.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {userTeachSkills.map((s) => (
                    <span key={s.skillId} className="badge-teach">
                      {s.name}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-ink-muted italic">
                  Nenhuma habilidade de ensino cadastrada.
                </span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-terracotta-soft/75 border border-terracotta-border flex items-start gap-3">
            <BookOpen
              className="w-4 h-4 text-terracotta-ink shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <span className="font-semibold text-terracotta-ink block mb-2">
                O que você procura aprender:
              </span>
              {userLearnSkills.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {userLearnSkills.map((s) => (
                    <span key={s.skillId} className="badge-learn">
                      {s.name}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-ink-muted italic">
                  Nenhum objetivo de aprendizado cadastrado.
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Verificador Client-Side da API Própria GET /api/matches (Receitas 18, 19 e 23) */}
      <MatchesApiVerifier />

      {/* Empty State Guiado caso o estudante ainda não tenha cadastrado habilidades */}
      {!userReady ? (
        <div className="academic-card rounded-3xl p-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-ochre-soft border border-ochre-border text-ochre-ink flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-xl font-display font-bold text-ink">
              Complete suas competências para liberar o Match Recíproco
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Cadastre ao menos uma habilidade que você domina e uma que deseja
              aprender para liberar sugestões personalizadas de troca.
            </p>
          </div>
          <div className="pt-2">
            <Link href="/skills" className="btn-primary">
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              Cadastrar Competências Agora
            </Link>
          </div>
        </div>
      ) : matches.length === 0 ? (
        <div className="academic-card rounded-3xl p-10 text-center space-y-4">
          <h2 className="text-xl font-display font-bold text-ink">
            Nenhum par direto encontrado para suas disciplinas atuais
          </h2>
          <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
            Explore o catálogo completo de estudantes ou adicione novas áreas de
            interesse ao seu portfólio acadêmico.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link href="/discover" className="btn-primary">
              <Compass className="w-4 h-4" aria-hidden="true" />
              Explorar Catálogo Geral
            </Link>
            <Link href="/skills" className="btn-secondary">
              Adicionar Mais Competências
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Seção 1: Matches Diretos Recíprocos (Peso Alto — Ex.: Felipe <-> Maria) */}
          {directReciprocalMatches.length > 0 && (
            <section
              aria-labelledby="direct-matches-heading"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-3.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-olive-ink block">
                    Prioridade Máxima • Match Direto (A ↔ B)
                  </span>
                  <h2
                    id="direct-matches-heading"
                    className="text-xl font-display font-bold text-ink mt-0.5"
                  >
                    Reciprocidade Exata de Conhecimentos
                  </h2>
                </div>
                <span className="badge-teach tabular-nums">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {directReciprocalMatches.length}{" "}
                  {directReciprocalMatches.length === 1
                    ? "par ideal"
                    : "pares ideais"}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

          {/* Seção 2: Matches Complementares por Categoria & Afinidade */}
          {complementaryMatches.length > 0 && (
            <section
              aria-labelledby="complementary-matches-heading"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-3.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-terracotta-ink block">
                    Sinergia Interdisciplinar • Categoria & Afinidade
                  </span>
                  <h2
                    id="complementary-matches-heading"
                    className="text-xl font-display font-bold text-ink mt-0.5"
                  >
                    Mentores Complementares por Área de Estudo
                  </h2>
                </div>
                <span className="badge-learn tabular-nums">
                  {complementaryMatches.length} sugestão(ões)
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
