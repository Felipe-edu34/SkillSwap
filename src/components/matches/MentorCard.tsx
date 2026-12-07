import Link from "next/link";
import {
  MapPin,
  Star,
  GraduationCap,
  BookOpen,
  Sparkles,
  UserCheck,
  CheckCircle2,
  LogIn,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from "lucide-react";
import { formatDistanceKm } from "@/lib/geolocation";
import ProposeExchangeModal, {
  type SkillOption,
} from "@/components/matches/ProposeExchangeModal";
import type { SkillSummary } from "@/lib/matching";

export interface MentorCardProps {
  userId: string;
  name: string;
  institutionOrArea: string | null;
  city: string | null;
  bio: string | null;
  teachSkills: SkillSummary[];
  learnSkills: SkillSummary[];
  averageRating: number | null;
  reviewsCount: number;
  completedExchangesCount?: number;
  distanceKm?: number | null;
  // Campos opcionais de Match (presentes em /matches e quando logado)
  score?: number;
  matchType?:
    | "RECIPROCO_DIRETO"
    | "COMPLEMENTAR_CATEGORIA"
    | "AFINIDADE_PARCIAL";
  matchTypeLabel?: string;
  headline?: string;
  reasons?: string[];
  suggestedOfferedSkillId?: string | null;
  suggestedRequestedSkillId?: string | null;
  // Contexto do usuário logado para habilitar o modal "Propor Troca"
  isAuthenticated: boolean;
  isCurrentUser?: boolean;
  myTeachSkills: SkillOption[];
}

const LEVEL_META: Record<
  SkillSummary["level"],
  { label: string; Icon: typeof SignalLow }
> = {
  INICIANTE: { label: "Iniciante", Icon: SignalLow },
  INTERMEDIARIO: { label: "Intermediário", Icon: SignalMedium },
  AVANCADO: { label: "Avançado", Icon: SignalHigh },
};

export default function MentorCard({
  userId,
  name,
  institutionOrArea,
  city,
  bio,
  teachSkills,
  learnSkills,
  averageRating,
  reviewsCount,
  completedExchangesCount = 0,
  distanceKm = null,
  score,
  matchType,
  matchTypeLabel,
  headline,
  reasons,
  suggestedOfferedSkillId,
  suggestedRequestedSkillId,
  isAuthenticated,
  isCurrentUser = false,
  myTeachSkills,
}: MentorCardProps) {
  const formattedDistance = formatDistanceKm(distanceKm);
  const peerTeachOptions: SkillOption[] = teachSkills.map((s) => ({
    id: s.skillId,
    name: s.name,
  }));

  const isTopReciprocal = matchType === "RECIPROCO_DIRETO";

  return (
    <article
      className={`academic-card academic-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-5 ${
        isTopReciprocal ? "ring-1 ring-olive/35 border-olive-border" : ""
      }`}
    >
      <div className="space-y-4">
        {/* Cabeçalho da Ficha de Mentoria */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              aria-hidden="true"
              className="w-12 h-12 rounded-2xl bg-terracotta-soft border border-terracotta-border text-terracotta-ink font-display font-bold text-base flex items-center justify-center shrink-0 shadow-xs"
            >
              {name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-display font-bold text-ink truncate">
                  <Link
                    href={`/profiles/${userId}`}
                    className="hover:text-terracotta-ink transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {name}
                  </Link>
                </h3>
                {isCurrentUser && (
                  <span className="badge-neutral text-[11px] py-0.5">
                    Você
                  </span>
                )}
              </div>

              <p className="text-xs font-medium text-terracotta-ink truncate mt-0.5">
                {institutionOrArea || "Pesquisador / Estudante Universitário"}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-muted mt-1.5">
                {city && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {city}
                  </span>
                )}
                {formattedDistance && (
                  <span className="inline-flex items-center gap-1 text-olive-ink font-semibold tabular-nums">
                    • a {formattedDistance}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Selo de Compatibilidade (%) + Avaliação Média */}
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            {score !== undefined && (
              <div
                className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 tabular-nums ${
                  score >= 80
                    ? "bg-olive-soft text-olive-ink border-olive-border"
                    : score >= 60
                    ? "bg-terracotta-soft text-terracotta-ink border-terracotta-border"
                    : "bg-stone text-ink-secondary border-edge"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{score}% Match</span>
              </div>
            )}

            <div className="inline-flex items-center gap-1 text-xs font-semibold text-ochre-ink bg-ochre-soft border border-ochre-border px-2.5 py-0.5 rounded-full tabular-nums">
              <Star
                className="w-3.5 h-3.5 fill-ochre-vivid text-ochre-vivid"
                aria-hidden="true"
              />
              {averageRating ? (
                <span>
                  {averageRating.toFixed(1)}{" "}
                  <span className="text-ink-muted font-normal">
                    ({reviewsCount})
                  </span>
                </span>
              ) : (
                <span className="text-ink-secondary font-medium">
                  Novo mentor
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bloco Explicativo do Porquê Houve Match */}
        {headline && (
          <div
            className={`p-3.5 rounded-2xl border text-xs space-y-1.5 ${
              isTopReciprocal
                ? "bg-olive-soft/70 border-olive-border text-olive-ink"
                : "bg-terracotta-soft/65 border-terracotta-border text-terracotta-ink"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                {headline}
              </span>
              {matchTypeLabel && (
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-surface border border-edge text-ink-secondary shrink-0">
                  {matchTypeLabel}
                </span>
              )}
            </div>

            {reasons && reasons.length > 0 && (
              <ul className="space-y-0.5 text-[11px] text-ink-secondary pl-5 list-disc leading-relaxed">
                {reasons.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Biografia Acadêmica Curta */}
        {bio && (
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-2">
            {bio}
          </p>
        )}

        {/* Duas Seções Claramente Separadas: "Pode ensinar" vs. "Quer aprender" */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Seção 1: Pode Ensinar */}
          <div className="p-3.5 rounded-2xl bg-olive-soft/55 border border-olive-border/80 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-olive-ink">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pode Ensinar</span>
            </div>
            {teachSkills.length === 0 ? (
              <p className="text-xs text-ink-muted italic">Não informado</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {teachSkills.map((s) => {
                  const level = LEVEL_META[s.level];
                  const LevelIcon = level.Icon;
                  return (
                    <span key={s.skillId} className="badge-teach">
                      <span>{s.name}</span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] opacity-90">
                        <LevelIcon className="w-3 h-3" aria-hidden="true" />
                        {level.label}
                      </span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Seção 2: Quer Aprender */}
          <div className="p-3.5 rounded-2xl bg-terracotta-soft/55 border border-terracotta-border/80 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-terracotta-ink">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quer Aprender</span>
            </div>
            {learnSkills.length === 0 ? (
              <p className="text-xs text-ink-muted italic">Não informado</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {learnSkills.map((s) => (
                  <span key={s.skillId} className="badge-learn">
                    {s.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rodapé do Card: Link de Histórico Acadêmico + Botão Propor Troca */}
      <div className="pt-4 border-t border-edge flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/profiles/${userId}`}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 rounded-full text-xs font-semibold text-ink-secondary hover:text-terracotta-ink transition-colors"
        >
          <UserCheck
            className="w-4 h-4 text-terracotta-ink"
            aria-hidden="true"
          />
          <span>Histórico Acadêmico</span>
          {completedExchangesCount > 0 && (
            <span className="text-ink-muted font-normal tabular-nums">
              ({completedExchangesCount} concluída
              {completedExchangesCount > 1 ? "s" : ""})
            </span>
          )}
        </Link>

        {!isCurrentUser &&
          (isAuthenticated ? (
            <ProposeExchangeModal
              receiverId={userId}
              receiverName={name}
              myTeachSkills={myTeachSkills}
              peerTeachSkills={peerTeachOptions}
              defaultOfferedSkillId={suggestedOfferedSkillId}
              defaultRequestedSkillId={suggestedRequestedSkillId}
              buttonLabel={score ? "Solicitar Troca" : "Propor Troca"}
            />
          ) : (
            <Link
              href={`/login?callbackUrl=/profiles/${userId}`}
              className="btn-secondary text-xs py-2 px-4"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              Entrar para Propor Troca
            </Link>
          ))}
      </div>
    </article>
  );
}
