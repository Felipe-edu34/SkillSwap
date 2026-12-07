import { requireCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import ExchangesTabs from "@/components/exchanges/ExchangesTabs";
import type { ExchangeItemData } from "@/components/exchanges/ExchangeCard";
import { ArrowLeftRight, Inbox, Send, Award } from "lucide-react";

export const metadata = {
  title: "Painel Pedagógico de Trocas",
};

export default async function ExchangesPage() {
  const user = await requireCurrentUser();

  const exchanges = await prisma.exchange.findMany({
    where: {
      OR: [{ requesterId: user.id }, { receiverId: user.id }],
    },
    include: {
      requester: {
        select: {
          id: true,
          name: true,
          institutionOrArea: true,
          city: true,
        },
      },
      receiver: {
        select: {
          id: true,
          name: true,
          institutionOrArea: true,
          city: true,
        },
      },
      offeredSkill: {
        select: {
          id: true,
          name: true,
          category: true,
        },
      },
      requestedSkill: {
        select: {
          id: true,
          name: true,
          category: true,
        },
      },
      meetings: {
        select: { id: true },
      },
      reviews: {
        include: {
          author: { select: { name: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  const serialized: ExchangeItemData[] = exchanges.map((ex) => ({
    id: ex.id,
    requesterId: ex.requesterId,
    receiverId: ex.receiverId,
    status: ex.status,
    message: ex.message,
    createdAt: ex.createdAt.toISOString(),
    updatedAt: ex.updatedAt.toISOString(),
    requester: ex.requester,
    receiver: ex.receiver,
    offeredSkill: ex.offeredSkill,
    requestedSkill: ex.requestedSkill,
    meetingsCount: ex.meetings.length,
    reviews: ex.reviews.map((r) => ({
      id: r.id,
      authorId: r.authorId,
      authorName: r.author.name,
      rating: r.rating,
      comment: r.comment,
    })),
  }));

  const isHistoryStatus = (status: ExchangeItemData["status"]) =>
    status === "CONCLUIDA" || status === "AVALIADA";

  const receivedExchanges = serialized.filter(
    (ex) => ex.receiverId === user.id && !isHistoryStatus(ex.status)
  );

  const sentExchanges = serialized.filter(
    (ex) => ex.requesterId === user.id && !isHistoryStatus(ex.status)
  );

  const historyExchanges = serialized.filter((ex) =>
    isHistoryStatus(ex.status)
  );

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">
          Fluxo Estruturado em 6 Etapas
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
          Painel Pedagógico de Trocas Acadêmicas
        </h1>
        <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
          Acompanhe solicitações recebidas e enviadas, avance pelas etapas de
          mentoria e registre pareceres após a conclusão dos estudos.
        </p>
      </div>

      {/* Resumo Estatístico das Trocas */}
      <section
        aria-label="Indicadores de intercâmbios"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="academic-card rounded-2xl p-5 flex items-center gap-4">
          <div
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-terracotta-soft border border-terracotta-border text-terracotta-ink flex items-center justify-center shrink-0"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-display font-bold text-ink block leading-none tabular-nums">
              {serialized.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">
              Total de intercâmbios
            </span>
          </div>
        </div>

        <div className="academic-card rounded-2xl p-5 flex items-center gap-4">
          <div
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-ochre-soft border border-ochre-border text-ochre-ink flex items-center justify-center shrink-0"
          >
            <Inbox className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-display font-bold text-ink block leading-none tabular-nums">
              {receivedExchanges.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">
              Recebidas em andamento
            </span>
          </div>
        </div>

        <div className="academic-card rounded-2xl p-5 flex items-center gap-4">
          <div
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-stone border border-edge text-ink-secondary flex items-center justify-center shrink-0"
          >
            <Send className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-display font-bold text-ink block leading-none tabular-nums">
              {sentExchanges.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">
              Enviadas em andamento
            </span>
          </div>
        </div>

        <div className="academic-card rounded-2xl p-5 flex items-center gap-4">
          <div
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-olive-soft border border-olive-border text-olive-ink flex items-center justify-center shrink-0"
          >
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-display font-bold text-ink block leading-none tabular-nums">
              {historyExchanges.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">
              Concluídas & avaliadas
            </span>
          </div>
        </div>
      </section>

      {/* Painel em Abas (Recebidas, Enviadas, Histórico) com Stepper de 6 Estados */}
      <ExchangesTabs
        currentUserId={user.id}
        receivedExchanges={receivedExchanges}
        sentExchanges={sentExchanges}
        historyExchanges={historyExchanges}
      />
    </div>
  );
}
