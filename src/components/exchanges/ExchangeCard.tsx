"use client";

/**
 * ============================================================================
 * CARD INDIVIDUAL DE TROCA DE CONHECIMENTOS (ExchangeCard)
 * Referência Pedagógica: Receitas 14, 18 e 20 + Máquina de 6 Estados
 * ============================================================================
 * Exibe o par recíproco de disciplinas, mensagem da proposta em `InfoPopover`,
 * `<ExchangeStepper />`, pareceres registrados, atalho para `/calendar`, botões
 * contextuais (`advanceExchangeStatusAction`) e `<ReviewModal />` quando elegível.
 */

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
import InfoPopover from "@/components/ui/InfoPopover";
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
    <article className="academic-card rounded-3xl p-5 sm:p-6 space-y-4">
      {/* Cabeçalho Compacto da Troca */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-edge pb-3.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={
                isRequester
                  ? "badge-learn text-[11px] py-0.5"
                  : "badge-pending text-[11px] py-0.5"
              }
            >
              {isRequester ? (
                <Send className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Inbox className="w-3 h-3" aria-hidden="true" />
              )}
              {isRequester ? "Enviada" : "Recebida"}
            </span>
            <span className="text-[11px] text-ink-muted tabular-nums">
              {new Date(exchange.updatedAt).toLocaleDateString("pt-BR")}
            </span>
            {exchange.message && (
              <InfoPopover
                label="Ler mensagem da proposta"
                title="Mensagem da Proposta"
                triggerIcon={<MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />}
                triggerText="Mensagem"
                align="left"
              >
                {exchange.message}
              </InfoPopover>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-display font-bold text-ink">
            <Link
              href={`/profiles/${partner.id}`}
              className="hover:text-brand-ink transition-colors"
            >
              {partner.name}
            </Link>
            {partner.institutionOrArea && (
              <span className="text-xs font-normal text-ink-muted ml-2">
                • {partner.institutionOrArea}
              </span>
            )}
          </h3>
        </div>

        <span
          className={`self-start sm:self-center tabular-nums ${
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

      {/* Par Recíproco de Disciplinas */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-2.5 items-center">
        <div className="md:col-span-5 px-4 py-3 rounded-2xl bg-sage-soft/75 border border-sage-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <GraduationCap
              className="w-4 h-4 text-sage-ink shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sage-ink block">
                Você ensina
              </span>
              <span className="text-sm font-display font-bold text-ink truncate block">
                {myTaughtSkill.name}
              </span>
            </div>
          </div>
          <span className="badge-neutral text-[10px] py-0.5 shrink-0">
            {myTaughtSkill.category}
          </span>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-mist border border-edge flex items-center justify-center text-brand-ink"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="md:col-span-5 px-4 py-3 rounded-2xl bg-brand-soft/75 border border-brand-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen
              className="w-4 h-4 text-brand-ink shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-ink block">
                {partner.name.split(" ")[0]} ensina
              </span>
              <span className="text-sm font-display font-bold text-ink truncate block">
                {myLearnedSkill.name}
              </span>
            </div>
          </div>
          <span className="badge-neutral text-[10px] py-0.5 shrink-0">
            {myLearnedSkill.category}
          </span>
        </div>
      </div>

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

      {/* Avaliações já registradas */}
      {exchange.reviews.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {exchange.reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-3 rounded-2xl bg-amber-soft/65 border border-amber-border text-xs space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-ink">{rev.authorName}</span>
                <span className="inline-flex items-center gap-1 font-bold text-amber-ink tabular-nums">
                  <Star
                    className="w-3.5 h-3.5 fill-amber-vivid text-amber-vivid"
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
      )}

      {/* Barra de Ações */}
      <div className="pt-3 border-t border-edge flex flex-wrap items-center justify-between gap-3">
        <div>
          {canScheduleMeeting && (
            <Link
              href={`/calendar?exchangeId=${exchange.id}`}
              className="btn-secondary text-xs py-2 px-4 tabular-nums"
            >
              <Calendar
                className="w-3.5 h-3.5 text-brand-ink"
                aria-hidden="true"
              />
              Agendar ({exchange.meetingsCount})
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {availableActions.map((act) => (
            <button
              key={act.nextStatus}
              type="button"
              disabled={isPending}
              onClick={() => handleTransition(act.nextStatus)}
              className={
                act.variant === "emerald"
                  ? "btn-sage text-xs py-2 px-4"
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
