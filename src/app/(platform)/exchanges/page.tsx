/**
 * ============================================================================
 * PÁGINA DO PAINEL PEDAGÓGICO DE TROCAS (Rota: /exchanges)
 * Referência Pedagógica: Receitas 16, 20 e Máquina de 6 Estados
 * ============================================================================
 * Server Component protegido que busca todas as trocas em que o usuário logado
 * é solicitante ou receptor, calcula indicadores e organiza as listas em 3 abas
 * (Recebidas, Enviadas e Histórico) delegadas ao Client Component `<ExchangesTabs />`.
 */

import { requireCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import ExchangesTabs from "@/components/exchanges/ExchangesTabs";
import type { ExchangeItemData } from "@/components/exchanges/ExchangeCard";
import InfoPopover from "@/components/ui/InfoPopover";
import { ArrowLeftRight, Inbox, Send, Award } from "lucide-react";

export const metadata = {
  title: "Painel Pedagógico de Trocas",
};

export default async function ExchangesPage() {
  const user = await requireCurrentUser();

  // Busca todas as trocas em que o estudante participa (como solicitante ou receptor)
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
    <div className="space-y-7">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
          Painel de Trocas
        </h1>
        <InfoPopover
          label="Sobre o fluxo de 6 etapas"
          title="Ciclo de 6 Etapas"
          align="left"
          compact
        >
          1. Enviada → 2. Aguardando aceite → 3. Confirmada → 4. Em andamento →
          5. Concluída → 6. Avaliada. Passe o mouse ou ative o ícone (i) em cada
          etapa do card para detalhes.
        </InfoPopover>
      </div>

      {/* Resumo Estatístico Compacto */}
      <section
        aria-label="Indicadores de intercâmbios"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
      >
        <div className="academic-card rounded-2xl p-4 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-2xl bg-brand-soft border border-brand-border text-brand-ink flex items-center justify-center shrink-0"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xl font-display font-bold text-ink block leading-none tabular-nums">
              {serialized.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">Total</span>
          </div>
        </div>

        <div className="academic-card rounded-2xl p-4 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-2xl bg-amber-soft border border-amber-border text-amber-ink flex items-center justify-center shrink-0"
          >
            <Inbox className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xl font-display font-bold text-ink block leading-none tabular-nums">
              {receivedExchanges.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">Recebidas</span>
          </div>
        </div>

        <div className="academic-card rounded-2xl p-4 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-2xl bg-mist border border-edge text-ink-secondary flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xl font-display font-bold text-ink block leading-none tabular-nums">
              {sentExchanges.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">Enviadas</span>
          </div>
        </div>

        <div className="academic-card rounded-2xl p-4 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink flex items-center justify-center shrink-0"
          >
            <Award className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xl font-display font-bold text-ink block leading-none tabular-nums">
              {historyExchanges.length}
            </span>
            <span className="text-xs text-ink-muted mt-1 block">Histórico</span>
          </div>
        </div>
      </section>

      {/* Painel em Abas com Stepper de 6 Estados */}
      <ExchangesTabs
        currentUserId={user.id}
        receivedExchanges={receivedExchanges}
        sentExchanges={sentExchanges}
        historyExchanges={historyExchanges}
      />
    </div>
  );
}
