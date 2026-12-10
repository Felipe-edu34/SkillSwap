/**
 * ============================================================================
 * FICHA ACADÊMICA DE MENTOR / COLEGA (MentorCard)
 * Referência Pedagógica: Receita 14 (Componente parametrizado com Props)
 * ============================================================================
 * Reutilizado tanto em `/matches` quanto em `/discover`. Exibe nota em estrelas,
 * selo de compatibilidade (%), distância Haversine, biografia/motivos sob
 * demanda (`InfoPopover`), blocos "Pode Ensinar" vs "Quer Aprender" e botão de troca.
 */

import Link from "next/link";
import {
  MapPin,
  Star,
  GraduationCap,
  BookOpen,
  Sparkles,
  UserCheck,
  LogIn,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from "lucide-react";
import { formatDistanceKm } from "@/lib/geolocation";
import ProposeExchangeModal, {
  type SkillOption,
} from "@/components/matches/ProposeExchangeModal";
import InfoPopover from "@/components/ui/InfoPopover";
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
      className={`academic-card academic-card-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-4 ${
        isTopReciprocal ? "ring-1 ring-sage/35 border-sage-border" : ""
      }`}
    >
      <div className="space-y-4">
        {/* Cabeçalho Enxuto da Ficha */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              aria-hidden="true"
              className="w-11 h-11 rounded-2xl bg-brand-soft border border-brand-border text-brand-ink font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-xs"
            >
              {name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-base sm:text-lg font-display font-bold text-ink truncate">
                  <Link
                    href={`/profiles/${userId}`}
                    className="hover:text-brand-ink transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {name}
                  </Link>
                </h3>
                {isCurrentUser && (
                  <span className="badge-neutral text-[10px] py-0.5">
                    Você
                  </span>
                )}
                {bio && (
                  <InfoPopover
                    label={`Sobre ${name}`}
                    title={`Resumo de ${name.split(" ")[0]}`}
                    align="left"
                    compact
                  >
                    {bio}
                  </InfoPopover>
                )}
              </div>

              <p className="text-xs font-medium text-brand-ink truncate mt-0.5">
                {institutionOrArea || "Estudante / Pesquisador"}
              </p>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted mt-1">
                {city && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    {city}
                  </span>
                )}
                {formattedDistance && (
                  <span className="text-sage-ink font-semibold tabular-nums">
                    • ~{formattedDistance}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Indicadores Numéricos: Compatibilidade + Nota + (i) Por quê? */}
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            {score !== undefined && (
              <div className="flex items-center gap-1">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1 tabular-nums ${
                    score >= 80
                      ? "bg-sage-soft text-sage-ink border-sage-border"
                      : score >= 60
                      ? "bg-brand-soft text-brand-ink border-brand-border"
                      : "bg-mist text-ink-secondary border-edge"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{score}%</span>
                </span>
                {(headline || (reasons && reasons.length > 0)) && (
                  <InfoPopover
                    label={`Critérios do match com ${name}`}
                    title={matchTypeLabel || "Critérios de Compatibilidade"}
                    compact
                  >
                    <div className="space-y-1.5">
                      {headline && (
                        <p className="font-semibold text-ink">{headline}</p>
                      )}
                      {reasons && reasons.length > 0 && (
                        <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                          {reasons.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </InfoPopover>
                )}
              </div>
            )}

            <div
              className="badge-pending py-0.5 px-2.5 tabular-nums"
              aria-label={
                averageRating
                  ? `Avaliação ${averageRating.toFixed(1)} com ${reviewsCount} pareceres`
                  : "Novo mentor sem avaliações"
              }
            >
              <Star
                className="w-3.5 h-3.5 fill-amber-vivid text-amber-vivid"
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
                <span>Novo</span>
              )}
            </div>
          </div>
        </div>

        {/* Duas Seções Compactas: Ensina vs Aprende */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-2xl bg-sage-soft/60 border border-sage-border/80 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sage-ink">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ensina</span>
            </div>
            {teachSkills.length === 0 ? (
              <p className="text-xs text-ink-muted italic">—</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {teachSkills.map((s) => {
                  const level = LEVEL_META[s.level];
                  const LevelIcon = level.Icon;
                  return (
                    <span key={s.skillId} className="badge-teach py-0.5">
                      <span>{s.name}</span>
                      <span
                        title={`Nível ${level.label}`}
                        className="inline-flex items-center gap-0.5 text-[10px] opacity-90"
                      >
                        <LevelIcon className="w-3 h-3" aria-hidden="true" />
                        <span className="sr-only">{level.label}</span>
                      </span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          <div className="p-3 rounded-2xl bg-brand-soft/60 border border-brand-border/80 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-ink">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Aprende</span>
            </div>
            {learnSkills.length === 0 ? (
              <p className="text-xs text-ink-muted italic">—</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {learnSkills.map((s) => (
                  <span key={s.skillId} className="badge-learn py-0.5">
                    {s.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rodapé Compacto */}
      <div className="pt-3 border-t border-edge flex flex-wrap items-center justify-between gap-2.5">
        <Link
          href={`/profiles/${userId}`}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 rounded-full text-xs font-semibold text-ink-secondary hover:text-brand-ink transition-colors"
        >
          <UserCheck className="w-4 h-4 text-brand-ink" aria-hidden="true" />
          <span>Perfil</span>
          {completedExchangesCount > 0 && (
            <span className="text-ink-muted font-normal tabular-nums">
              • {completedExchangesCount}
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
              Entrar
            </Link>
          ))}
      </div>
    </article>
  );
}
