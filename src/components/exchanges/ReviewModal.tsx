"use client";

/**
 * ============================================================================
 * MODAL DE AVALIAÇÃO POR PARES (Etapa 6: AVALIADA — ReviewModal)
 * Referência Pedagógica: Receitas 18 (useState) e 20 (Server Actions)
 * ============================================================================
 * Permite escolher nota de 1 a 5 estrelas (WAI-ARIA radiogroup) e escrever um
 * parecer construtivo, chamando `createReviewAction` via `useActionState`.
 */

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { createReviewAction, type ReviewActionState } from "@/actions/reviews";
import { Star, X, CheckCircle2, AlertCircle, Send } from "lucide-react";

interface ReviewModalProps {
  exchangeId: string;
  partnerName: string;
  taughtSkillName: string;
  learnedSkillName: string;
}

const RATING_LABELS: Record<number, string> = {
  1: "1 estrela — Precisa melhorar",
  2: "2 estrelas — Regular",
  3: "3 estrelas — Boa experiência",
  4: "4 estrelas — Muito boa",
  5: "5 estrelas — Mentoria excelente",
};

const initialState: ReviewActionState = {};

export default function ReviewModal({
  exchangeId,
  partnerName,
  taughtSkillName,
  learnedSkillName,
}: ReviewModalProps) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [state, formAction, isPending] = useActionState(
    createReviewAction,
    initialState
  );

  const modalId = useId();
  const titleId = `${modalId}-title`;
  const descId = `${modalId}-desc`;
  const commentId = `${modalId}-comment`;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const starRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const dialog = dialogRef.current;
      const focusableSelector =
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

      const timer = window.setTimeout(() => {
        const focusables = dialog?.querySelectorAll<HTMLElement>(focusableSelector);
        focusables?.[0]?.focus();
      }, 10);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && !isPending) {
          e.preventDefault();
          setOpen(false);
          return;
        }
        if (e.key === "Tab" && dialog) {
          const focusables = Array.from(
            dialog.querySelectorAll<HTMLElement>(focusableSelector)
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open, isPending]);

  const handleStarKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    starValue: number
  ) => {
    let nextValue = starValue;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      nextValue = Math.min(5, starValue + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      nextValue = Math.max(1, starValue - 1);
    } else {
      return;
    }
    e.preventDefault();
    setRating(nextValue);
    starRefs.current[nextValue - 1]?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="btn-amber text-xs py-2 px-4"
      >
        <Star className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
        Avaliar (Etapa 6)
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isPending) {
              setOpen(false);
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="surface-glass-strong bg-surface/95 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-calm-lg animate-modal-pop max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-edge pb-3.5">
              <div>
                <span
                  id={descId}
                  className="text-[11px] font-semibold uppercase tracking-wider text-amber-ink tabular-nums block"
                >
                  Etapa 6 de 6 • Certificação
                </span>
                <h2
                  id={titleId}
                  className="text-lg font-display font-bold text-ink mt-0.5"
                >
                  Avaliar Mentoria com {partnerName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={isPending}
                aria-label="Fechar janela de avaliação"
                className="btn-icon shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {state.success ? (
              <div className="space-y-4 py-2">
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink text-xs flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-sage-ink shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">
                      Avaliação Registrada!
                    </p>
                    <p className="leading-relaxed">{state.message}</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn-primary text-xs"
                  >
                    Concluir
                  </button>
                </div>
              </div>
            ) : (
              <form action={formAction} className="space-y-4">
                <input type="hidden" name="exchangeId" value={exchangeId} />
                <input type="hidden" name="rating" value={rating} />

                <div className="p-3 rounded-2xl bg-mist/70 border border-edge text-xs text-ink-secondary">
                  <strong className="text-sage-ink">{taughtSkillName}</strong> ↔{" "}
                  <strong className="text-brand-ink">{learnedSkillName}</strong>
                </div>

                {state.error && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="p-3.5 rounded-2xl bg-danger-soft border border-danger-border text-danger-ink text-xs flex items-start gap-2.5"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-danger-ink shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{state.error}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <span
                    id={`${modalId}-rating-label`}
                    className="label-academic mb-0"
                  >
                    Nota (1 a 5)
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby={`${modalId}-rating-label`}
                    className="flex flex-wrap items-center gap-2 pt-1"
                  >
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isFilled = starValue <= rating;
                      const isChecked = starValue === rating;
                      return (
                        <button
                          key={starValue}
                          ref={(el) => {
                            starRefs.current[starValue - 1] = el;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isChecked}
                          aria-label={RATING_LABELS[starValue]}
                          tabIndex={isChecked ? 0 : -1}
                          onClick={() => setRating(starValue)}
                          onKeyDown={(e) => handleStarKeyDown(e, starValue)}
                          className={`min-h-[44px] min-w-[52px] px-3 py-2 rounded-xl border transition-all duration-150 flex items-center justify-center gap-1.5 text-xs font-bold tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                            isFilled
                              ? "bg-amber-soft border-amber-border text-amber-ink shadow-xs"
                              : "bg-surface border-edge text-ink-muted hover:bg-surface-hover"
                          }`}
                        >
                          <Star
                            className={`w-4 h-4 ${
                              isFilled
                                ? "fill-amber-vivid text-amber-vivid"
                                : "text-ink-muted"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{starValue}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-amber-ink font-medium tabular-nums">
                    {RATING_LABELS[rating]}
                  </p>
                </div>

                <div>
                  <label htmlFor={commentId} className="label-academic">
                    Parecer Construtivo
                  </label>
                  <textarea
                    id={commentId}
                    name="comment"
                    required
                    rows={3}
                    placeholder={`Comentário sobre a mentoria com ${partnerName}...`}
                    className="input-academic text-xs resize-none leading-relaxed"
                  />
                  {state.fieldErrors?.comment && (
                    <p
                      role="alert"
                      className="text-xs text-danger-ink mt-1.5 font-medium"
                    >
                      {state.fieldErrors.comment[0]}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-edge">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn-secondary text-xs"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="btn-primary text-xs"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    {isPending ? "Enviando..." : "Registrar Avaliação"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
