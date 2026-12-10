"use client";

/**
 * ============================================================================
 * ERROR BOUNDARY GLOBAL DA APLICAÇÃO (`error.tsx`)
 * ============================================================================
 * Componente cliente especial do App Router que intercepta exceções em tempo
 * de execução e permite ao usuário tentar novamente (`reset()`) ou voltar à home.
 */

import { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[SkillSwap Error Boundary]:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-canvas flex items-center justify-center p-6 focus:outline-none"
    >
      <div
        role="alert"
        className="surface-glass-strong rounded-3xl max-w-lg w-full p-8 text-center space-y-5"
      >
        <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-soft border border-amber-border flex items-center justify-center text-amber-ink">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-ink">
            Interrupção no Ambiente
          </p>
          <h1 className="text-2xl font-display font-bold text-ink">
            Não foi possível concluir a operação
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            {error.message ||
              "Ocorreu uma falha inesperada. Tente recarregar ou retornar ao início."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button type="button" onClick={() => reset()} className="btn-primary">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Tentar Novamente
          </button>
          <Link href="/" className="btn-secondary">
            <Home className="w-4 h-4" aria-hidden="true" />
            Início
          </Link>
        </div>
      </div>
    </main>
  );
}
