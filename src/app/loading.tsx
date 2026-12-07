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
            <div className="h-4 w-32 bg-stone rounded-full" />
            <div className="h-7 w-72 max-w-full bg-stone rounded-xl" />
          </div>
          <div className="h-11 w-36 bg-stone rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="academic-card rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-stone" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-3/4 bg-stone rounded-full" />
                  <div className="h-3 w-1/2 bg-stone/70 rounded-full" />
                </div>
              </div>
              <div className="h-16 bg-stone/60 rounded-2xl" />
              <div className="flex gap-2">
                <div className="h-7 w-24 bg-olive-soft rounded-full" />
                <div className="h-7 w-24 bg-terracotta-soft rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
