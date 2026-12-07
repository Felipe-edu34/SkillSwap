import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import {
  calculateHaversineDistanceKm,
  formatDistanceKm,
} from "@/lib/geolocation";
import ProposeExchangeModal from "@/components/matches/ProposeExchangeModal";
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
 * Pré-indexa os identificadores dos perfis existentes no build, mantendo
 * suporte dinâmico para novos estudantes cadastrados em tempo de execução.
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
  // Desestruturação assíncrona do parâmetro de rota dinâmica (Receita 21)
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

  // Unifica o Histórico de Aprendizagem (trocas CONCLUIDAS e AVALIADAS)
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
    <div className="space-y-8">
      {/* 1. Cabeçalho Institucional do Estudante / Mentor */}
      <section
        aria-labelledby="profile-name-heading"
        className="surface-glass-strong rounded-3xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="w-16 h-16 rounded-2xl bg-terracotta text-white font-display font-bold text-2xl flex items-center justify-center shrink-0 shadow-xs"
            >
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1
                  id="profile-name-heading"
                  className="text-2xl sm:text-3xl font-display font-bold text-ink"
                >
                  {profile.name}
                </h1>
                {isOwnProfile && (
                  <span className="badge-neutral">Seu Currículo Acadêmico</span>
                )}
              </div>

              <p className="text-sm font-semibold text-terracotta-ink flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {profile.institutionOrArea ||
                    "Comunidade Acadêmica SkillSwap"}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted pt-0.5">
                {profile.city && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {profile.city}
                  </span>
                )}
                {distanceKm !== null && (
                  <span className="text-olive-ink font-semibold tabular-nums">
                    • Distância Haversine: {formatDistanceKm(distanceKm)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Membro desde{" "}
                  {new Date(profile.createdAt).toLocaleDateString("pt-BR", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Métricas e Botão de Ação */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 self-start">
            <div className="px-4 py-2.5 rounded-2xl bg-ochre-soft border border-ochre-border text-center min-w-[105px]">
              <div className="flex items-center justify-center gap-1 text-base font-bold text-ochre-ink tabular-nums">
                <Star
                  className="w-4 h-4 fill-ochre-vivid text-ochre-vivid"
                  aria-hidden="true"
                />
                <span>{averageRating ? averageRating.toFixed(1) : "—"}</span>
              </div>
              <span className="text-[11px] font-medium text-ochre-ink block tabular-nums">
                {reviewsCount} avaliação(ões)
              </span>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-olive-soft border border-olive-border text-center min-w-[115px]">
              <div className="text-base font-bold text-olive-ink tabular-nums">
                {learningHistory.length}
              </div>
              <span className="text-[11px] font-medium text-olive-ink block">
                Trocas certificadas
              </span>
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
                buttonLabel="Propor Troca Acadêmica"
                buttonClassName="btn-primary text-xs px-5"
              />
            ) : (
              <Link
                href={`/login?callbackUrl=/profiles/${profile.id}`}
                className="btn-primary text-xs"
              >
                Entrar para Propor Troca
              </Link>
            )}
          </div>
        </div>

        {/* Biografia */}
        <div className="p-4 rounded-2xl bg-stone/65 border border-edge text-sm text-ink-secondary leading-relaxed">
          {profile.bio ||
            "Este estudante ainda não adicionou uma apresentação acadêmica detalhada."}
        </div>
      </section>

      {/* 2. Grade de Competências com Nível (Iniciante, Intermediário, Avançado) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Competências que Ensina */}
        <section
          aria-labelledby="profile-teach-heading"
          className="academic-card rounded-3xl p-6 space-y-4"
        >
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
                  id="profile-teach-heading"
                  className="text-base font-display font-bold text-ink"
                >
                  Pode Ensinar (Mentoria)
                </h2>
                <p className="text-xs text-ink-muted">
                  Disciplinas ofertadas para troca
                </p>
              </div>
            </div>
            <span className="badge-teach tabular-nums">{teachSkills.length}</span>
          </div>

          {teachSkills.length === 0 ? (
            <p className="text-xs text-ink-muted italic py-4">
              Nenhuma competência de ensino registrada.
            </p>
          ) : (
            <div className="space-y-3">
              {teachSkills.map((us) => {
                const level = LEVEL_META[us.level];
                const LevelIcon = level.Icon;
                return (
                  <div
                    key={us.id}
                    className="p-4 rounded-2xl bg-stone/55 border border-edge space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-ink">
                        {us.skill.name}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="badge-neutral text-[11px] py-0.5">
                          {us.skill.category}
                        </span>
                        <span className="badge-teach text-[11px] py-0.5">
                          <LevelIcon className="w-3 h-3" aria-hidden="true" />
                          {level.label}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {us.notes || us.skill.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Competências que Quer Aprender */}
        <section
          aria-labelledby="profile-learn-heading"
          className="academic-card rounded-3xl p-6 space-y-4"
        >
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
                  id="profile-learn-heading"
                  className="text-base font-display font-bold text-ink"
                >
                  Quer Aprender (Interesses)
                </h2>
                <p className="text-xs text-ink-muted">
                  Objetivos atuais de desenvolvimento
                </p>
              </div>
            </div>
            <span className="badge-learn tabular-nums">{learnSkills.length}</span>
          </div>

          {learnSkills.length === 0 ? (
            <p className="text-xs text-ink-muted italic py-4">
              Nenhum objetivo de aprendizado listado.
            </p>
          ) : (
            <div className="space-y-3">
              {learnSkills.map((us) => {
                const level = LEVEL_META[us.level];
                const LevelIcon = level.Icon;
                return (
                  <div
                    key={us.id}
                    className="p-4 rounded-2xl bg-stone/55 border border-edge space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-ink">
                        {us.skill.name}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="badge-neutral text-[11px] py-0.5">
                          {us.skill.category}
                        </span>
                        <span className="badge-learn text-[11px] py-0.5">
                          <LevelIcon className="w-3 h-3" aria-hidden="true" />
                          Base: {level.label}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {us.notes || us.skill.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* 3. Histórico de Aprendizagem (Registro/Certificado de Trocas Concluídas) */}
      <section
        aria-labelledby="profile-history-heading"
        className="academic-card rounded-3xl p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-4">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-2xl bg-olive-soft border border-olive-border text-olive-ink flex items-center justify-center"
            >
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="profile-history-heading"
                className="text-lg font-display font-bold text-ink"
              >
                Histórico de Aprendizagem & Certificação por Pares
              </h2>
              <p className="text-xs text-ink-muted">
                Registro oficial de intercâmbios concluídos e avaliados na
                plataforma
              </p>
            </div>
          </div>
          <span className="badge-teach tabular-nums">
            {learningHistory.length} registro(s)
          </span>
        </div>

        {learningHistory.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-edge-strong/50 rounded-2xl space-y-1.5">
            <p className="text-sm font-semibold text-ink">
              Nenhuma troca concluída até o momento
            </p>
            <p className="text-xs text-ink-secondary leading-relaxed max-w-md mx-auto">
              Assim que um ciclo de mentoria atingir as etapas
              &ldquo;Concluída&rdquo; ou &ldquo;Avaliada&rdquo;, ele será
              certificado neste histórico.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {learningHistory.map((record) => (
              <div
                key={record.id}
                className="p-4 rounded-2xl bg-stone/55 border border-edge space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="badge-teach text-[11px] py-0.5">
                    {record.status === "AVALIADA" ? (
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {record.status === "AVALIADA"
                      ? "Certificada & Avaliada"
                      : "Concluída"}
                  </span>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {new Date(record.completedAt).toLocaleDateString("pt-BR")}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink">
                  <span className="badge-teach">
                    Ensinou: {record.taughtSkill.name}
                  </span>
                  <ArrowLeftRight
                    className="w-3.5 h-3.5 text-ink-muted shrink-0"
                    aria-hidden="true"
                  />
                  <span className="badge-learn">
                    Aprendeu: {record.learnedSkill.name}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-edge flex items-center justify-between gap-2 text-xs text-ink-secondary">
                  <span>
                    Parceiro(a):{" "}
                    <Link
                      href={`/profiles/${record.partner.id}`}
                      className="font-semibold text-terracotta-ink hover:underline"
                    >
                      {record.partner.name}
                    </Link>
                  </span>
                  <span className="text-[11px] text-ink-muted truncate max-w-[180px]">
                    {record.partner.institutionOrArea}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Bloco de Pareceres e Avaliações Recebidas */}
      <section
        aria-labelledby="profile-reviews-heading"
        className="academic-card rounded-3xl p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-edge pb-4">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-2xl bg-ochre-soft border border-ochre-border text-ochre-ink flex items-center justify-center"
            >
              <MessageSquareQuote className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="profile-reviews-heading"
                className="text-lg font-display font-bold text-ink"
              >
                Pareceres Acadêmicos Recebidos
              </h2>
              <p className="text-xs text-ink-muted">
                Avaliações qualitativas registradas após a conclusão das
                mentorias
              </p>
            </div>
          </div>
        </div>

        {profile.reviewsReceived.length === 0 ? (
          <p className="text-xs text-ink-muted italic py-4">
            Este estudante ainda não recebeu avaliações em trocas concluídas.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.reviewsReceived.map((review) => (
              <blockquote
                key={review.id}
                className="p-4 rounded-2xl bg-surface border border-edge space-y-2.5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <Link
                      href={`/profiles/${review.author.id}`}
                      className="text-sm font-semibold text-ink hover:text-terracotta-ink transition-colors"
                    >
                      {review.author.name}
                    </Link>
                    <p className="text-[11px] text-ink-muted">
                      {review.author.institutionOrArea}
                    </p>
                  </div>

                  <div
                    className="badge-pending tabular-nums"
                    aria-label={`Nota ${review.rating} de 5 estrelas`}
                  >
                    <Star
                      className="w-3.5 h-3.5 fill-ochre-vivid text-ochre-vivid"
                      aria-hidden="true"
                    />
                    <span>{review.rating}.0</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <div className="pt-2 border-t border-edge flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                  <span>
                    Troca: {review.exchange.offeredSkill.name} ↔{" "}
                    {review.exchange.requestedSkill.name}
                  </span>
                  <span className="tabular-nums shrink-0">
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
