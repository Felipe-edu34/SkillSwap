"use client";

import { useState } from "react";
import { RefreshCw, Code2, ChevronDown, ChevronUp } from "lucide-react";

interface ApiMatchPreview {
  userId: string;
  name: string;
  score: number;
  matchTypeLabel: string;
  headline: string;
}

/**
 * Componente Client-Side que demonstra o consumo direto da API própria
 * GET /api/matches a partir do navegador com fetch() + useState (Receitas 18, 19 e 23).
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
      aria-label="Inspeção do endpoint de compatibilidade"
      className="academic-card rounded-2xl p-4 sm:p-5 bg-stone/55 space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-2xl bg-surface border border-edge flex items-center justify-center text-terracotta-ink shrink-0"
          >
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-semibold text-ink block">
              Inspeção do Endpoint REST Próprio (GET /api/matches)
            </span>
            <span className="text-[11px] text-ink-muted leading-relaxed block">
              Teste a consulta assíncrona via fetch() no cliente filtrando por
              score mínimo.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={minScoreFilter}
            onChange={(e) => setMinScoreFilter(e.target.value)}
            aria-label="Filtrar score mínimo"
            className="input-academic min-h-[44px] py-2 px-3 text-xs w-36 bg-surface tabular-nums"
          >
            <option value="0">Score ≥ 0%</option>
            <option value="50">Score ≥ 50%</option>
            <option value="70">Score ≥ 70%</option>
            <option value="85">Score ≥ 85%</option>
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
            {loading ? "Consultando..." : "Consultar API JSON"}
          </button>

          {apiData && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              aria-label={
                expanded ? "Recolher resultados JSON" : "Expandir resultados JSON"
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
          aria-label="Resultados retornados pela API"
          className="pt-3 border-t border-edge space-y-2.5 animate-fade-slide"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
            <span>
              Resposta JSON de{" "}
              <code className="font-mono text-terracotta-ink">
                /api/matches?minScore={minScoreFilter}
              </code>
              :
            </span>
            <span className="tabular-nums font-medium">
              {apiData.matches?.length ?? 0} resultado(s)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {apiData.matches?.map((m) => (
              <div
                key={m.userId}
                className="p-3 rounded-2xl bg-surface border border-edge text-xs flex items-center justify-between gap-2"
              >
                <div className="truncate">
                  <p className="font-semibold text-ink truncate">{m.name}</p>
                  <p className="text-[11px] text-ink-muted truncate">
                    {m.headline}
                  </p>
                </div>
                <span className="badge-teach tabular-nums shrink-0">
                  {m.score}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
