"use client";

/**
 * ============================================================================
 * STEPPER PEDAGÓGICO DAS 6 ETAPAS DA TROCA (ExchangeStepper)
 * Referência Pedagógica: Receita 14 (Props) + Máquina de 6 Estados + WCAG 2.2
 * ============================================================================
 * Desenha a barra `role="progressbar"` e a lista ordenada `<ol>` com os 6 estados
 * de `EXCHANGE_STEPS`, trazendo a descrição de cada etapa sob `InfoPopover` e
 * a orientação de próxima ação conforme o papel (`requester` ou `receiver`).
 */

import { ExchangeStatus } from "@prisma/client";
import { EXCHANGE_STEPS, getStepMeta } from "@/lib/exchange-state";
import { Check, Clock, CircleDot } from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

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
    <div className="space-y-3">
      {/* Barra de Progresso Acessível */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-ink-muted tabular-nums">
          <span>Progresso</span>
          <span>
            Etapa {currentStepNumber}/{EXCHANGE_STEPS.length} ({progressPercentage}%)
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={currentStepNumber}
          aria-valuemin={1}
          aria-valuemax={EXCHANGE_STEPS.length}
          aria-label={`Progresso do intercâmbio: etapa ${currentStepNumber} de ${EXCHANGE_STEPS.length}, ${currentMeta.label}`}
          className="h-2 w-full rounded-full bg-mist overflow-hidden border border-edge"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-sage to-brand transition-all duration-300 ease-fluid"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Lista Ordenada Semântica com os 6 Estados + (i) sob demanda */}
      <ol
        aria-label="Etapas do fluxo de troca"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
      >
        {EXCHANGE_STEPS.map((step) => {
          const isCompleted = step.stepNumber < currentStepNumber;
          const isActive = step.stepNumber === currentStepNumber;

          return (
            <li
              key={step.status}
              aria-current={isActive ? "step" : undefined}
              className={`p-2.5 rounded-2xl border text-xs transition-all duration-200 ease-fluid flex items-center justify-between gap-1.5 ${
                isCompleted
                  ? "bg-sage-soft border-sage-border text-sage-ink"
                  : isActive
                  ? "bg-brand border-brand text-white shadow-calm ring-2 ring-brand/25"
                  : "bg-mist/50 border-edge text-ink-muted"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                    isCompleted
                      ? "bg-sage text-white"
                      : isActive
                      ? "bg-white text-brand-ink"
                      : "bg-surface text-ink-secondary border border-edge"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3 h-3" />
                  ) : isActive ? (
                    <CircleDot className="w-3 h-3" />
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
                        ? "text-sage-ink/90"
                        : isActive
                        ? "text-white/90"
                        : "text-ink-muted"
                    }`}
                  >
                    {isCompleted
                      ? "Concluída"
                      : isActive
                      ? "Atual"
                      : "Pendente"}
                  </span>
                </div>
              </div>

              <InfoPopover
                label={`Detalhes da etapa ${step.stepNumber}: ${step.label}`}
                title={`Etapa ${step.stepNumber}/6 — ${step.label}`}
                compact
                align="center"
              >
                <p>{step.description}</p>
              </InfoPopover>
            </li>
          );
        })}
      </ol>

      {/* Orientação Contextual Concisa */}
      <div
        role="status"
        aria-live="polite"
        className="px-3.5 py-2.5 rounded-2xl bg-mist/65 border border-edge flex items-center gap-2 text-xs text-ink-secondary"
      >
        <Clock
          className="w-4 h-4 text-brand-ink shrink-0"
          aria-hidden="true"
        />
        <span>{currentMeta.actionGuidance[role]}</span>
      </div>
    </div>
  );
}
