"use client";

/**
 * ============================================================================
 * INSPETOR CLIENT-SIDE DA API PRÓPRIA (GET /api/matches)
 * Referência Pedagógica: Receitas 18 (useState), 19 (API) e 23 (fetch no cliente)
 * ============================================================================
 * Demonstra o consumo assíncrono da API própria conectada ao banco de dados
 * diretamente do navegador usando `fetch("/api/matches?minScore=...")`.
 */

import { useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

interface ApiMatchPreview {
  userId: string;
  name: string;
  score: number;
  matchTypeLabel: string;
  headline: string;
}

/**
 * Componente Client-Side que consome a API própria GET /api/matches
 * diretamente do navegador via fetch() + useState (Receitas 18, 19 e 23),
 * apresentado ao estudante como um filtro rápido de afinidade.
 */
export default function MatchesApiVerifier() {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [minScoreFilter, setMinScoreFilter] = useState("50");
  const [apiData, setApiData] = useState<{
    generatedAt?: string;
    matches?: ApiMatchPreview[];
  } | null>(null);

  async function handleFetchFromApi() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/matches?minScore=${encodeURIComponent(minScoreFilter)}`
      );
      const json = await res.json();
      setApiData(json);
      setExpanded(true);
    } catch (err) {
      console.error("Erro ao consultar /api/matches:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-label="Filtro rápido de compatibilidade"
      className="academic-card rounded-2xl p-4 bg-mist/55 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-2xl bg-surface border border-edge flex items-center justify-center text-brand-ink shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-ink">
            Filtrar por compatibilidade
          </span>
          <InfoPopover
            label="Sobre o filtro de compatibilidade"
            title="Filtro Rápido de Afinidade"
            align="left"
            compact
          >
            Escolha o percentual mínimo de afinidade para atualizar a lista de
            colegas recomendados em tempo real sem recarregar a página.
          </InfoPopover>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={minScoreFilter}
            onChange={(e) => setMinScoreFilter(e.target.value)}
            aria-label="Compatibilidade mínima"
            className="input-academic min-h-[44px] py-2 px-3 text-xs w-40 bg-surface tabular-nums"
          >
            <option value="0">Mínimo 0%</option>
            <option value="50">Mínimo 50%</option>
            <option value="70">Mínimo 70%</option>
            <option value="85">Mínimo 85%</option>
          </select>

          <button
            type="button"
            onClick={handleFetchFromApi}
            disabled={loading}
            className="btn-secondary text-xs py-2 px-4"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            {loading ? "Filtrando..." : "Filtrar pares"}
          </button>

          {apiData && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              aria-label={
                expanded ? "Recolher resultados" : "Expandir resultados"
              }
              className="btn-icon"
            >
              {expanded ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {expanded && apiData && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Resultados filtrados por compatibilidade"
          className="pt-3 border-t border-edge space-y-2.5 animate-fade-slide"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
            <span className="font-medium text-ink-secondary">
              Colegas com compatibilidade ≥ {minScoreFilter}%
            </span>
            <span className="tabular-nums font-medium">
              {apiData.matches?.length ?? 0} encontrado(s)
            </span>
          </div>

          {apiData.matches && apiData.matches.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {apiData.matches.map((m) => (
                <Link
                  key={m.userId}
                  href={`/profiles/${m.userId}`}
                  className="p-3 rounded-2xl bg-surface border border-edge hover:border-brand-border hover:bg-surface-hover transition-colors text-xs flex items-center justify-between gap-2"
                >
                  <div className="truncate">
                    <p className="font-semibold text-ink truncate">{m.name}</p>
                    <p className="text-[11px] text-ink-muted truncate">
                      {m.headline}
                    </p>
                  </div>
                  <span className="badge-teach tabular-nums shrink-0 py-0.5">
                    {m.score}%
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-ink-muted py-2">
              Nenhum colega atingiu esse percentual mínimo de compatibilidade.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
