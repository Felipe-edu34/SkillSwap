/**
 * ============================================================================
 * ARQUIVO ESPECIAL DE CARREGAMENTO GLOBAL (UI Streaming)
 * Referência Pedagógica: Receita 21 (loading.tsx e UI Streaming)
 * ============================================================================
 * Exibido automaticamente pelo Next.js App Router como esqueleto animado
 * enquanto páginas assíncronas da raiz estão buscando dados no servidor.
 */

export default function GlobalLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6"
    >
      <span className="sr-only">Carregando ambiente acadêmico SkillSwap...</span>
      <div className="w-full max-w-4xl space-y-6 animate-pulse">
        <div className="flex items-center justify-between border-b border-edge pb-5">
          <div className="space-y-2.5">
            <div className="h-4 w-32 bg-mist rounded-full" />
            <div className="h-7 w-72 max-w-full bg-mist rounded-xl" />
          </div>
          <div className="h-11 w-36 bg-mist rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="academic-card rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-mist" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-3/4 bg-mist rounded-full" />
                  <div className="h-3 w-1/2 bg-mist/70 rounded-full" />
                </div>
              </div>
              <div className="h-16 bg-mist/60 rounded-2xl" />
              <div className="flex gap-2">
                <div className="h-7 w-24 bg-sage-soft rounded-full" />
                <div className="h-7 w-24 bg-brand-soft rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
