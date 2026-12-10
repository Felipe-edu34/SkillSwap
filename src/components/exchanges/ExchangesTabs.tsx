"use client";

/**
 * ============================================================================
 * ABAS DO PAINEL DE TROCAS COM ACESSIBILIDADE WAI-ARIA (ExchangesTabs)
 * Referência Pedagógica: Receita 18 (Client Component + useState)
 * ============================================================================
 * Alterna entre "Recebidas", "Enviadas" e "Histórico" usando `useState`,
 * seguindo o padrão `role="tablist"` / `role="tab"` com navegação por teclado
 * (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
 */

import { useRef, useState } from "react";
import Link from "next/link";
import ExchangeCard, {
  type ExchangeItemData,
} from "@/components/exchanges/ExchangeCard";
import { Inbox, Send, Award, Compass } from "lucide-react";

interface ExchangesTabsProps {
  currentUserId: string;
  receivedExchanges: ExchangeItemData[];
  sentExchanges: ExchangeItemData[];
  historyExchanges: ExchangeItemData[];
}

export default function ExchangesTabs({
  currentUserId,
  receivedExchanges,
  sentExchanges,
  historyExchanges,
}: ExchangesTabsProps) {
  const [activeTab, setActiveTab] = useState<"received" | "sent" | "history">(
    receivedExchanges.length > 0 ? "received" : "sent"
  );

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabs = [
    {
      id: "received" as const,
      label: "Recebidas",
      count: receivedExchanges.length,
      icon: Inbox,
    },
    {
      id: "sent" as const,
      label: "Enviadas",
      count: sentExchanges.length,
      icon: Send,
    },
    {
      id: "history" as const,
      label: "Histórico",
      count: historyExchanges.length,
      icon: Award,
    },
  ];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const targetTab = tabs[nextIndex];
    setActiveTab(targetTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const currentList =
    activeTab === "received"
      ? receivedExchanges
      : activeTab === "sent"
      ? sentExchanges
      : historyExchanges;

  return (
    <div className="space-y-6">
      {/* Abas de Navegação WAI-ARIA */}
      <div
        role="tablist"
        aria-label="Categorias de trocas acadêmicas"
        className="flex flex-wrap items-center gap-2 border-b border-edge pb-3.5"
      >
        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ease-fluid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                active
                  ? "bg-brand text-white shadow-xs"
                  : "bg-surface text-ink-secondary border border-edge hover:bg-surface-hover hover:text-ink"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-mist text-ink-secondary"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Painel de Cards da Aba Ativa */}
      <div
        key={activeTab}
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
        className="animate-fade-slide focus:outline-none"
      >
        {currentList.length === 0 ? (
          <div className="academic-card rounded-3xl p-10 text-center space-y-3.5">
            <h2 className="text-base sm:text-lg font-display font-bold text-ink">
              Nenhum registro nesta aba
            </h2>
            <p className="text-xs text-ink-secondary max-w-sm mx-auto">
              {activeTab === "received"
                ? "Sem solicitações recebidas em andamento."
                : activeTab === "sent"
                ? "Sem propostas enviadas em andamento."
                : "Suas trocas concluídas aparecerão aqui."}
            </p>
            <Link href="/matches" className="btn-primary text-xs">
              <Compass className="w-4 h-4" aria-hidden="true" />
              Ver Matches
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {currentList.map((exchange) => (
              <ExchangeCard
                key={exchange.id}
                exchange={exchange}
                currentUserId={currentUserId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
