/**
 * ============================================================================
 * LOADING DA PLATAFORMA INTERNA (UI Streaming)
 * Referência Pedagógica: Receita 21 (loading.tsx) + Receita 15 (Layouts)
 * ============================================================================
 * Exibe skeletons apenas na área principal enquanto a Sidebar e a Topbar
 * permanecem visíveis e interativas durante trocas de rota.
 */

export default function PlatformLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="space-y-6 animate-pulse"
    >
      <span className="sr-only">Carregando seção da plataforma...</span>
      <div className="academic-card rounded-3xl p-6 space-y-3">
        <div className="h-5 w-48 bg-mist rounded-full" />
        <div className="h-4 w-96 max-w-full bg-mist/70 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div key={idx} className="academic-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-2 flex-1">
                <div className="h-5 w-40 bg-mist rounded-full" />
                <div className="h-3.5 w-28 bg-mist/70 rounded-full" />
              </div>
              <div className="h-7 w-16 bg-brand-soft rounded-full" />
            </div>
            <div className="h-16 bg-mist/60 rounded-2xl border border-edge" />
            <div className="flex items-center gap-2 pt-2">
              <div className="h-7 w-24 bg-sage-soft rounded-full" />
              <div className="h-7 w-24 bg-brand-soft rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
