/**
 * ============================================================================
 * LOADING DEDICADO DE PERFIL ACADÊMICO (UI Streaming)
 * Referência Pedagógica: Receita 21 (loading.tsx em Rota Dinâmica [id])
 * ============================================================================
 * Exibido imediatamente durante o carregamento de `/profiles/[id]` enquanto
 * o servidor consulta o histórico e as avaliações do estudante no PostgreSQL.
 */

export default function ProfileLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="space-y-6 animate-pulse"
    >
      <span className="sr-only">Carregando perfil acadêmico...</span>
      <div className="academic-card rounded-3xl p-8 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-mist" />
          <div className="space-y-2 flex-1">
            <div className="h-6 w-64 max-w-full bg-mist rounded-full" />
            <div className="h-4 w-48 max-w-full bg-mist/70 rounded-full" />
          </div>
        </div>
        <div className="h-16 bg-mist/60 rounded-2xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="academic-card rounded-3xl p-6 h-56" />
        <div className="academic-card rounded-3xl p-6 h-56" />
      </div>
    </div>
  );
}
