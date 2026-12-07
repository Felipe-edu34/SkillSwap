"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ExchangeStatus } from "@prisma/client";
import {
  getAvailableActionsForUser,
  getStepMeta,
} from "@/lib/exchange-state";
import { advanceExchangeStatusAction } from "@/actions/exchanges";
import ExchangeStepper from "@/components/exchanges/ExchangeStepper";
import ReviewModal from "@/components/exchanges/ReviewModal";
import {
  ArrowLeftRight,
  Calendar,
  GraduationCap,
  BookOpen,
  Star,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Inbox,
  Send,
  Clock,
} from "lucide-react";

export interface ExchangeItemData {
  id: string;
  requesterId: string;
  receiverId: string;
  status: ExchangeStatus;
  message: string | null;
  createdAt: string;
  updatedAt: string;
  requester: {
    id: string;
    name: string;
    institutionOrArea: string | null;
    city: string | null;
  };
  receiver: {
    id: string;
    name: string;
    institutionOrArea: string | null;
    city: string | null;
  };
  offeredSkill: {
    id: string;
    name: string;
    category: string;
  };
  requestedSkill: {
    id: string;
    name: string;
    category: string;
  };
  meetingsCount: number;
  reviews: Array<{
    id: string;
    authorId: string;
    authorName: string;
    rating: number;
    comment: string;
  }>;
}

interface ExchangeCardProps {
  exchange: ExchangeItemData;
  currentUserId: string;
}

export default function ExchangeCard({
  exchange,
  currentUserId,
}: ExchangeCardProps) {
  const [isPending, startTransition] = useTransition();
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const isRequester = exchange.requesterId === currentUserId;
  const role: "requester" | "receiver" = isRequester ? "requester" : "receiver";
  const partner = isRequester ? exchange.receiver : exchange.requester;

  // Do ponto de vista do usuário logado: o que ele ensina e o que ele aprende nesta troca
  const myTaughtSkill = isRequester
    ? exchange.offeredSkill
    : exchange.requestedSkill;
  const myLearnedSkill = isRequester
    ? exchange.requestedSkill
    : exchange.offeredSkill;

  const stepMeta = getStepMeta(exchange.status);
  const availableActions = getAvailableActionsForUser({
    currentStatus: exchange.status,
    actorUserId: currentUserId,
    requesterId: exchange.requesterId,
    receiverId: exchange.receiverId,
  });

  const hasCurrentUserReviewed = exchange.reviews.some(
    (r) => r.authorId === currentUserId
  );

  const canEvaluate =
    (exchange.status === "CONCLUIDA" || exchange.status === "AVALIADA") &&
    !hasCurrentUserReviewed;

  const canScheduleMeeting =
    exchange.status === "CONFIRMADA" || exchange.status === "EM_ANDAMENTO";

  const handleTransition = (nextStatus: ExchangeStatus) => {
    setFeedbackError(null);
    startTransition(async () => {
      const formData = new FormData();
      formData.set("exchangeId", exchange.id);
      formData.set("nextStatus", nextStatus);
      const res = await advanceExchangeStatusAction(formData);
      if (res.error) {
        setFeedbackError(res.error);
      }
    });
  };

  const isDone =
    exchange.status === "CONCLUIDA" || exchange.status === "AVALIADA";
  const isWaiting =
    exchange.status === "SOLICITACAO_ENVIADA" ||
    exchange.status === "AGUARDANDO_ACEITE";

  return (
    <article className="academic-card rounded-3xl p-6 sm:p-7 space-y-5">
      {/* Cabeçalho da Troca */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-edge pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={
                isRequester ? "badge-learn text-[11px]" : "badge-pending text-[11px]"
              }
            >
              {isRequester ? (
                <Send className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Inbox className="w-3 h-3" aria-hidden="true" />
              )}
              {isRequester
                ? "Solicitação Enviada por Você"
                : "Solicitação Recebida"}
            </span>
            <span className="text-xs text-ink-muted tabular-nums">
              • Atualizada em{" "}
              {new Date(exchange.updatedAt).toLocaleDateString("pt-BR")}
            </span>
          </div>

          <h3 className="text-lg font-display font-bold text-ink">
            Intercâmbio com{" "}
            <Link
              href={`/profiles/${partner.id}`}
              className="text-terracotta-ink hover:underline"
            >
              {partner.name}
            </Link>
          </h3>
          <p className="text-xs text-ink-muted">
            {partner.institutionOrArea || "Estudante / Mentor"}
            {partner.city ? ` • ${partner.city}` : ""}
          </p>
        </div>

        {/* Badge de Status Atual com ícone + texto */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <span
            className={`tabular-nums ${
              isDone
                ? "badge-teach"
                : isWaiting
                ? "badge-pending"
                : "badge-learn"
            }`}
          >
            {isDone ? (
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            Etapa {stepMeta.stepNumber}/6: {stepMeta.label}
          </span>
        </div>
      </div>

      {/* Par Recíproco de Disciplinas */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
        <div className="md:col-span-5 p-4 rounded-2xl bg-olive-soft/75 border border-olive-border flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-olive-ink flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              Você Ensina
            </span>
            <p className="text-sm font-display font-bold text-ink mt-0.5">
              {myTaughtSkill.name}
            </p>
          </div>
          <span className="badge-neutral text-[11px] shrink-0">
            {myTaughtSkill.category}
          </span>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-stone border border-edge flex items-center justify-center text-terracotta-ink"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>

        <div className="md:col-span-5 p-4 rounded-2xl bg-terracotta-soft/75 border border-terracotta-border flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta-ink flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              {partner.name.split(" ")[0]} Ensina
            </span>
            <p className="text-sm font-display font-bold text-ink mt-0.5">
              {myLearnedSkill.name}
            </p>
          </div>
          <span className="badge-neutral text-[11px] shrink-0">
            {myLearnedSkill.category}
          </span>
        </div>
      </div>

      {/* Mensagem da Proposta */}
      {exchange.message && (
        <div className="p-4 rounded-2xl bg-stone/60 border border-edge text-xs sm:text-sm text-ink-secondary flex items-start gap-2.5 leading-relaxed">
          <MessageSquare
            className="w-4 h-4 text-ink-muted shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <span className="font-semibold text-ink">
              Mensagem da proposta:{" "}
            </span>
            <span>{exchange.message}</span>
          </div>
        </div>
      )}

      {/* Stepper Pedagógico de 6 Estados */}
      <ExchangeStepper currentStatus={exchange.status} role={role} />

      {feedbackError && (
        <div
          role="alert"
          className="p-3.5 rounded-2xl bg-danger-soft border border-danger-border text-danger-ink text-xs flex items-center gap-2.5"
        >
          <AlertCircle
            className="w-4 h-4 text-danger-ink shrink-0"
            aria-hidden="true"
          />
          <span>{feedbackError}</span>
        </div>
      )}

      {/* Avaliações já registradas nesta troca */}
      {exchange.reviews.length > 0 && (
        <div className="pt-2 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted tabular-nums">
            Pareceres Acadêmicos Registrados ({exchange.reviews.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exchange.reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-3.5 rounded-2xl bg-ochre-soft/65 border border-ochre-border text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">
                    {rev.authorName}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-ochre-ink tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 fill-ochre-vivid text-ochre-vivid"
                      aria-hidden="true"
                    />
                    {rev.rating}.0
                  </span>
                </div>
                <p className="text-ink-secondary italic leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Barra de Ações Contextuais por Papel do Usuário */}
      <div className="pt-4 border-t border-edge flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs">
          {canScheduleMeeting && (
            <Link
              href={`/calendar?exchangeId=${exchange.id}`}
              className="btn-secondary text-xs py-2 px-4 tabular-nums"
            >
              <Calendar
                className="w-3.5 h-3.5 text-terracotta-ink"
                aria-hidden="true"
              />
              Agendar Sessão ({exchange.meetingsCount} encontro
              {exchange.meetingsCount === 1 ? "" : "s"})
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {availableActions.map((act) => (
            <button
              key={act.nextStatus}
              type="button"
              disabled={isPending}
              onClick={() => handleTransition(act.nextStatus)}
              className={
                act.variant === "emerald"
                  ? "btn-olive text-xs py-2 px-4"
                  : act.variant === "primary"
                  ? "btn-primary text-xs py-2 px-4"
                  : "btn-secondary text-xs py-2 px-4"
              }
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              {isPending ? "Atualizando..." : act.buttonLabel}
            </button>
          ))}

          {canEvaluate && (
            <ReviewModal
              exchangeId={exchange.id}
              partnerName={partner.name}
              taughtSkillName={myTaughtSkill.name}
              learnedSkillName={myLearnedSkill.name}
            />
          )}
        </div>
      </div>
    </article>
  );
}
