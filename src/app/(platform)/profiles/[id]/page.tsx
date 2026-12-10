/**
 * ============================================================================
 * PÁGINA DINÂMICA DE PERFIL & HISTÓRICO ACADÊMICO (Rota: /profiles/[id])
 * Referência Pedagógica: Receita 21 (Rota Dinâmica, await params, SSG e ISR)
 * ============================================================================
 * Server Component dinâmico que pré-gera parâmetros com `generateStaticParams()`,
 * desestrutura `const { id } = await params`, chama `notFound()` se o registro
 * não existir e exibe competências, Histórico de Aprendizagem e avaliações.
 */

import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import {
  calculateHaversineDistanceKm,
  formatDistanceKm,
} from "@/lib/geolocation";
import ProposeExchangeModal from "@/components/matches/ProposeExchangeModal";
import InfoPopover from "@/components/ui/InfoPopover";
import {
  GraduationCap,
  BookOpen,
  MapPin,
  Star,
  Award,
  Calendar,
  ArrowLeftRight,
  MessageSquareQuote,
  Pencil,
  CheckCircle2,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from "lucide-react";

/**
 * Geração Estática de Parâmetros para Rotas Dinâmicas (Receita 21).
 */
export async function generateStaticParams() {
  try {
    const users = await prisma.user.findMany({
      select: { id: true },
      take: 25,
    });
    return users.map((u) => ({ id: u.id }));
  } catch {
    return [];
  }
}

const LEVEL_META: Record<
  "INICIANTE" | "INTERMEDIARIO" | "AVANCADO",
  { label: string; Icon: typeof SignalLow }
> = {
  INICIANTE: { label: "Iniciante", Icon: SignalLow },
  INTERMEDIARIO: { label: "Intermediário", Icon: SignalMedium },
  AVANCADO: { label: "Avançado", Icon: SignalHigh },
};

export default async function ProfileDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [profile, currentUser] = await Promise.all([
    prisma.user.findUnique({
      where: { id },
      include: {
        skills: {
          include: { skill: true },
          orderBy: { createdAt: "asc" },
        },
        reviewsReceived: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                institutionOrArea: true,
              },
            },
            exchange: {
              include: {
                offeredSkill: { select: { name: true } },
                requestedSkill: { select: { name: true } },
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
        sentExchanges: {
          where: { status: { in: ["CONCLUIDA", "AVALIADA"] } },
          include: {
            receiver: {
              select: { id: true, name: true, institutionOrArea: true },
            },
            offeredSkill: { select: { name: true, category: true } },
            requestedSkill: { select: { name: true, category: true } },
          },
          orderBy: { updatedAt: "desc" },
        },
        receivedExchanges: {
          where: { status: { in: ["CONCLUIDA", "AVALIADA"] } },
          include: {
            requester: {
              select: { id: true, name: true, institutionOrArea: true },
            },
            offeredSkill: { select: { name: true, category: true } },
            requestedSkill: { select: { name: true, category: true } },
          },
          orderBy: { updatedAt: "desc" },
        },
      },
    }),
    getCurrentUser(),
  ]);

  if (!profile) {
    notFound();
  }

  let myTeachSkills: Array<{ id: string; name: string }> = [];
  if (currentUser && currentUser.id !== profile.id) {
    const mySkills = await prisma.userSkill.findMany({
      where: { userId: currentUser.id, type: "TEACH" },
      include: { skill: { select: { id: true, name: true } } },
    });
    myTeachSkills = mySkills.map((s) => ({
      id: s.skill.id,
      name: s.skill.name,
    }));
  }

  const teachSkills = profile.skills.filter((s) => s.type === "TEACH");
  const learnSkills = profile.skills.filter((s) => s.type === "LEARN");

  const reviewsCount = profile.reviewsReceived.length;
  const averageRating =
    reviewsCount > 0
      ? Number(
          (
            profile.reviewsReceived.reduce((acc, r) => acc + r.rating, 0) /
            reviewsCount
          ).toFixed(1)
        )
      : null;

  const distanceKm =
    currentUser && currentUser.id !== profile.id
      ? calculateHaversineDistanceKm(
          currentUser.latitude,
          currentUser.longitude,
          profile.latitude,
          profile.longitude
        )
      : null;

  const learningHistory = [
    ...profile.sentExchanges.map((ex) => ({
      id: ex.id,
      status: ex.status,
      completedAt: ex.updatedAt,
      partner: ex.receiver,
      taughtSkill: ex.offeredSkill,
      learnedSkill: ex.requestedSkill,
    })),
    ...profile.receivedExchanges.map((ex) => ({
      id: ex.id,
      status: ex.status,
      completedAt: ex.updatedAt,
      partner: ex.requester,
      taughtSkill: ex.requestedSkill,
      learnedSkill: ex.offeredSkill,
    })),
  ].sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());

  const isOwnProfile = currentUser?.id === profile.id;

  return (
    <div className="space-y-7">
      {/* 1. Cabeçalho Compacto do Perfil */}
      <section
        aria-labelledby="profile-name-heading"
        className="surface-glass-strong rounded-3xl p-6 sm:p-7 space-y-4"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="w-14 h-14 rounded-2xl bg-brand text-white font-display font-bold text-xl flex items-center justify-center shrink-0 shadow-xs"
            >
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  id="profile-name-heading"
                  className="text-2xl font-display font-bold text-ink"
                >
                  {profile.name}
                </h1>
                {isOwnProfile && (
                  <span className="badge-neutral py-0.5 text-[11px]">
                    Seu Perfil
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm font-semibold text-brand-ink flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {profile.institutionOrArea ||
                    "Comunidade Acadêmica SkillSwap"}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted pt-0.5">
                {profile.city && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {profile.city}
                  </span>
                )}
                {distanceKm !== null && (
                  <span className="text-sage-ink font-semibold tabular-nums">
                    • ~{formatDistanceKm(distanceKm)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {new Date(profile.createdAt).toLocaleDateString("pt-BR", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
            <div className="badge-pending py-2 px-3.5 tabular-nums">
              <Star
                className="w-4 h-4 fill-amber-vivid text-amber-vivid"
                aria-hidden="true"
              />
              <span>{averageRating ? averageRating.toFixed(1) : "—"}</span>
              <span className="text-ink-muted font-normal">
                ({reviewsCount})
              </span>
            </div>

            <div className="badge-teach py-2 px-3.5 tabular-nums">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>{learningHistory.length} certificadas</span>
            </div>

            {isOwnProfile ? (
              <Link href="/skills" className="btn-secondary text-xs">
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                Editar Competências
              </Link>
            ) : currentUser ? (
              <ProposeExchangeModal
                receiverId={profile.id}
                receiverName={profile.name}
                myTeachSkills={myTeachSkills}
                peerTeachSkills={teachSkills.map((t) => ({
                  id: t.skill.id,
                  name: t.skill.name,
                }))}
                buttonLabel="Propor Troca"
                buttonClassName="btn-primary text-xs px-5"
              />
            ) : (
              <Link
                href={`/login?callbackUrl=/profiles/${profile.id}`}
                className="btn-primary text-xs"
              >
                Entrar para Propor
              </Link>
            )}
          </div>
        </div>

        {profile.bio && (
          <p className="p-3.5 rounded-2xl bg-mist/60 border border-edge text-xs sm:text-sm text-ink-secondary leading-relaxed">
            {profile.bio}
          </p>
        )}
      </section>

      {/* 2. Competências (Ementa sob demanda via ícone (i)) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section
          aria-labelledby="profile-teach-heading"
          className="academic-card rounded-3xl p-5 sm:p-6 space-y-3.5"
        >
          <div className="flex items-center justify-between border-b border-edge pb-3">
            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink flex items-center justify-center"
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <h2
                id="profile-teach-heading"
                className="text-base font-display font-bold text-ink"
              >
                Pode Ensinar
              </h2>
            </div>
            <span className="badge-teach tabular-nums">{teachSkills.length}</span>
          </div>

          {teachSkills.length === 0 ? (
            <p className="text-xs text-ink-muted italic py-3">
              Nenhuma competência registrada.
            </p>
          ) : (
            <div className="space-y-2.5">
              {teachSkills.map((us) => {
                const level = LEVEL_META[us.level];
                const LevelIcon = level.Icon;
                const details = us.notes || us.skill.description;
                return (
                  <div
                    key={us.id}
                    className="px-4 py-3 rounded-2xl bg-mist/55 border border-edge flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="font-display font-bold text-sm text-ink block truncate">
                        {us.skill.name}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {us.skill.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="badge-teach text-[11px] py-0.5">
                        <LevelIcon className="w-3 h-3" aria-hidden="true" />
                        {level.label}
                      </span>
                      {details && (
                        <InfoPopover
                          label={`Detalhes de ${us.skill.name}`}
                          title={us.skill.name}
                          compact
                        >
                          {details}
                        </InfoPopover>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section
          aria-labelledby="profile-learn-heading"
          className="academic-card rounded-3xl p-5 sm:p-6 space-y-3.5"
        >
          <div className="flex items-center justify-between border-b border-edge pb-3">
            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-2xl bg-brand-soft border border-brand-border text-brand-ink flex items-center justify-center"
              >
                <BookOpen className="w-4 h-4" />
              </div>
              <h2
                id="profile-learn-heading"
                className="text-base font-display font-bold text-ink"
              >
                Quer Aprender
              </h2>
            </div>
            <span className="badge-learn tabular-nums">{learnSkills.length}</span>
          </div>

          {learnSkills.length === 0 ? (
            <p className="text-xs text-ink-muted italic py-3">
              Nenhum objetivo listado.
            </p>
          ) : (
            <div className="space-y-2.5">
              {learnSkills.map((us) => {
                const level = LEVEL_META[us.level];
                const LevelIcon = level.Icon;
                const details = us.notes || us.skill.description;
                return (
                  <div
                    key={us.id}
                    className="px-4 py-3 rounded-2xl bg-mist/55 border border-edge flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="font-display font-bold text-sm text-ink block truncate">
                        {us.skill.name}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {us.skill.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="badge-learn text-[11px] py-0.5">
                        <LevelIcon className="w-3 h-3" aria-hidden="true" />
                        {level.label}
                      </span>
                      {details && (
                        <InfoPopover
                          label={`Detalhes de ${us.skill.name}`}
                          title={us.skill.name}
                          compact
                        >
                          {details}
                        </InfoPopover>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* 3. Histórico Certificado */}
      <section
        aria-labelledby="profile-history-heading"
        className="academic-card rounded-3xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-edge pb-3.5">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink flex items-center justify-center"
            >
              <Award className="w-4 h-4" />
            </div>
            <h2
              id="profile-history-heading"
              className="text-base sm:text-lg font-display font-bold text-ink"
            >
              Histórico Certificado
            </h2>
          </div>
          <span className="badge-teach tabular-nums">
            {learningHistory.length}
          </span>
        </div>

        {learningHistory.length === 0 ? (
          <p className="text-xs text-ink-muted italic py-3">
            Nenhuma troca concluída até o momento.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {learningHistory.map((record) => (
              <div
                key={record.id}
                className="p-4 rounded-2xl bg-mist/55 border border-edge space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="badge-teach text-[11px] py-0.5">
                    {record.status === "AVALIADA" ? (
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {record.status === "AVALIADA" ? "Avaliada" : "Concluída"}
                  </span>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {new Date(record.completedAt).toLocaleDateString("pt-BR")}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                  <span className="badge-teach py-0.5">
                    {record.taughtSkill.name}
                  </span>
                  <ArrowLeftRight
                    className="w-3.5 h-3.5 text-ink-muted shrink-0"
                    aria-hidden="true"
                  />
                  <span className="badge-learn py-0.5">
                    {record.learnedSkill.name}
                  </span>
                </div>

                <div className="pt-2 border-t border-edge flex items-center justify-between gap-2 text-xs text-ink-secondary">
                  <Link
                    href={`/profiles/${record.partner.id}`}
                    className="font-semibold text-brand-ink hover:underline"
                  >
                    {record.partner.name}
                  </Link>
                  <span className="text-[11px] text-ink-muted truncate max-w-[180px]">
                    {record.partner.institutionOrArea}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Pareceres Recebidos */}
      <section
        aria-labelledby="profile-reviews-heading"
        className="academic-card rounded-3xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2.5 border-b border-edge pb-3.5">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-2xl bg-amber-soft border border-amber-border text-amber-ink flex items-center justify-center"
          >
            <MessageSquareQuote className="w-4 h-4" />
          </div>
          <h2
            id="profile-reviews-heading"
            className="text-base sm:text-lg font-display font-bold text-ink"
          >
            Pareceres Recebidos
          </h2>
        </div>

        {profile.reviewsReceived.length === 0 ? (
          <p className="text-xs text-ink-muted italic py-3">
            Sem avaliações registradas ainda.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {profile.reviewsReceived.map((review) => (
              <blockquote
                key={review.id}
                className="p-4 rounded-2xl bg-surface border border-edge space-y-2 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/profiles/${review.author.id}`}
                    className="text-sm font-semibold text-ink hover:text-brand-ink transition-colors"
                  >
                    {review.author.name}
                  </Link>
                  <span className="badge-pending py-0.5 tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 fill-amber-vivid text-amber-vivid"
                      aria-hidden="true"
                    />
                    {review.rating}.0
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <div className="pt-2 border-t border-edge flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                  <span>
                    {review.exchange.offeredSkill.name} ↔{" "}
                    {review.exchange.requestedSkill.name}
                  </span>
                  <span className="tabular-nums">
                    {new Date(review.createdAt).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </blockquote>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
