import { ExchangeStatus } from "@prisma/client";
import { EXCHANGE_STEPS, getStepMeta } from "@/lib/exchange-state";
import { Check, Clock, CircleDot } from "lucide-react";

interface ExchangeStepperProps {
  currentStatus: ExchangeStatus;
  role: "requester" | "receiver";
}

export default function ExchangeStepper({
  currentStatus,
  role,
}: ExchangeStepperProps) {
  const currentMeta = getStepMeta(currentStatus);
  const currentStepNumber = currentMeta.stepNumber;
  const progressPercentage = Math.round(
    (currentStepNumber / EXCHANGE_STEPS.length) * 100
  );

  return (
    <div className="space-y-3.5">
      {/* Barra de Progresso Acessível */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-ink-muted tabular-nums">
          <span>Progresso do ciclo de mentoria</span>
          <span>
            Etapa {currentStepNumber} de {EXCHANGE_STEPS.length} (
            {progressPercentage}%)
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={currentStepNumber}
          aria-valuemin={1}
          aria-valuemax={EXCHANGE_STEPS.length}
          aria-label={`Progresso do intercâmbio: etapa ${currentStepNumber} de ${EXCHANGE_STEPS.length}, ${currentMeta.label}`}
          className="h-2 w-full rounded-full bg-stone overflow-hidden border border-edge"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-olive to-terracotta transition-all duration-300 ease-fluid"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Lista Ordenada Semântica com os 6 Estados */}
      <ol
        aria-label="Etapas do fluxo de troca"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5"
      >
        {EXCHANGE_STEPS.map((step) => {
          const isCompleted = step.stepNumber < currentStepNumber;
          const isActive = step.stepNumber === currentStepNumber;

          return (
            <li
              key={step.status}
              aria-current={isActive ? "step" : undefined}
              className={`p-3 rounded-2xl border text-xs transition-all duration-200 ease-fluid flex items-center gap-2.5 ${
                isCompleted
                  ? "bg-olive-soft border-olive-border text-olive-ink"
                  : isActive
                  ? "bg-terracotta border-terracotta text-white shadow-earth ring-2 ring-terracotta/25"
                  : "bg-stone/50 border-edge text-ink-muted"
              }`}
            >
              <div
                aria-hidden="true"
                className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                  isCompleted
                    ? "bg-olive text-white"
                    : isActive
                    ? "bg-white text-terracotta-ink"
                    : "bg-surface text-ink-secondary border border-edge"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5" />
                ) : isActive ? (
                  <CircleDot className="w-3.5 h-3.5" />
                ) : (
                  step.stepNumber
                )}
              </div>

              <div className="min-w-0">
                <span className="font-semibold block truncate leading-tight">
                  {step.label}
                </span>
                <span
                  className={`text-[10px] block truncate mt-0.5 tabular-nums ${
                    isCompleted
                      ? "text-olive-ink/90 font-medium"
                      : isActive
                      ? "text-white/90 font-medium"
                      : "text-ink-muted"
                  }`}
                >
                  {isCompleted
                    ? `Etapa ${step.stepNumber}/6 • Concluída`
                    : isActive
                    ? `Etapa ${step.stepNumber}/6 • Atual`
                    : `Etapa ${step.stepNumber}/6 • Pendente`}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Orientação Pedagógica Contextual para o Papel do Usuário */}
      <div
        role="status"
        aria-live="polite"
        className="px-4 py-3 rounded-2xl bg-stone/70 border border-edge flex items-start gap-2.5 text-xs leading-relaxed"
      >
        <Clock
          className="w-4 h-4 text-terracotta-ink shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <span className="text-ink-secondary">
          <strong className="text-ink tabular-nums">
            Etapa Atual ({currentMeta.stepNumber}/6 — {currentMeta.label}):
          </strong>{" "}
          {currentMeta.actionGuidance[role]}
        </span>
      </div>
    </div>
  );
}
