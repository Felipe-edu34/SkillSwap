"use client";

/**
 * ============================================================================
 * MODAL ACESSÍVEL DE PROPOSTA DE TROCA (Etapa 1: SOLICITACAO_ENVIADA)
 * Referência Pedagógica: Receitas 18 (Client + useState) e 20 (Server Actions)
 * ============================================================================
 * Abre um modal com fechamento por `Esc`, já pré-seleciona as disciplinas
 * sugeridas pelo algoritmo de match e dispara `createExchangeProposalAction`.
 */

import { useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  createExchangeProposalAction,
  type ExchangeActionState,
} from "@/actions/exchanges";
import {
  ArrowLeftRight,
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

export interface SkillOption {
  id: string;
  name: string;
}

interface ProposeExchangeModalProps {
  receiverId: string;
  receiverName: string;
  myTeachSkills: SkillOption[];
  peerTeachSkills: SkillOption[];
  defaultOfferedSkillId?: string | null;
  defaultRequestedSkillId?: string | null;
  buttonLabel?: string;
  buttonClassName?: string;
}

const initialState: ExchangeActionState = {};

export default function ProposeExchangeModal({
  receiverId,
  receiverName,
  myTeachSkills,
  peerTeachSkills,
  defaultOfferedSkillId,
  defaultRequestedSkillId,
  buttonLabel = "Propor Troca",
  buttonClassName = "btn-primary text-xs py-2 px-4",
}: ProposeExchangeModalProps) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(
    createExchangeProposalAction,
    initialState
  );

  const modalId = useId();
  const titleId = `${modalId}-title`;
  const descId = `${modalId}-desc`;
  const offeredSelectId = `${modalId}-offered`;
  const requestedSelectId = `${modalId}-requested`;
  const messageTextareaId = `${modalId}-message`;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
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

  const firstName = receiverName.split(" ")[0];

  const initialOffered =
    defaultOfferedSkillId || myTeachSkills[0]?.id || "";
  const initialRequested =
    defaultRequestedSkillId || peerTeachSkills[0]?.id || "";

  const canPropose =
    myTeachSkills.length > 0 && peerTeachSkills.length > 0;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={buttonClassName}
      >
        <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
        {buttonLabel}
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
              <div className="flex items-center gap-2">
                <div>
                  <span
                    id={descId}
                    className="text-[11px] font-semibold uppercase tracking-wider text-brand-ink tabular-nums block"
                  >
                    Etapa 1 de 6
                  </span>
                  <h2
                    id={titleId}
                    className="text-lg font-display font-bold text-ink mt-0.5"
                  >
                    Propor Troca com {receiverName}
                  </h2>
                </div>
                <InfoPopover
                  label="Como funciona a etapa 1"
                  title="Formalização da Troca"
                  align="left"
                  compact
                >
                  Ao enviar, o colega receberá sua proposta e poderá aceitá-la
                  para liberar o agendamento de encontros na agenda.
                </InfoPopover>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={isPending}
                aria-label="Fechar janela de proposta"
                className="btn-icon shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {!canPropose ? (
              <div className="space-y-4">
                <div
                  role="alert"
                  className="p-4 rounded-2xl bg-amber-soft border border-amber-border text-amber-ink text-xs space-y-1.5 leading-relaxed"
                >
                  <p className="font-semibold">Competências necessárias:</p>
                  <p>
                    Você precisa ter ao menos 1 competência em{" "}
                    <strong>&ldquo;Pode Ensinar&rdquo;</strong> e {firstName}{" "}
                    também deve possuir ao menos 1 competência ofertada.
                  </p>
                </div>
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn-secondary text-xs"
                  >
                    Fechar
                  </button>
                  <Link href="/skills" className="btn-primary text-xs">
                    Minhas Competências
                  </Link>
                </div>
              </div>
            ) : state.success ? (
              <div className="space-y-4 py-2">
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink text-sm flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-sage-ink shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-semibold">Proposta Enviada!</p>
                    <p className="text-xs leading-relaxed">{state.message}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn-secondary text-xs"
                  >
                    Continuar
                  </button>
                  <Link href="/exchanges" className="btn-primary text-xs">
                    Painel de Trocas
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <form action={formAction} className="space-y-4">
                <input type="hidden" name="receiverId" value={receiverId} />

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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor={offeredSelectId}
                      className="label-academic text-sage-ink"
                    >
                      Você ensina
                    </label>
                    <select
                      id={offeredSelectId}
                      name="offeredSkillId"
                      defaultValue={initialOffered}
                      className="input-academic text-xs"
                    >
                      {myTeachSkills.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={requestedSelectId}
                      className="label-academic text-brand-ink"
                    >
                      {firstName} ensina
                    </label>
                    <select
                      id={requestedSelectId}
                      name="requestedSkillId"
                      defaultValue={initialRequested}
                      className="input-academic text-xs"
                    >
                      {peerTeachSkills.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={messageTextareaId} className="label-academic">
                    Mensagem
                  </label>
                  <textarea
                    id={messageTextareaId}
                    name="message"
                    required
                    rows={3}
                    defaultValue={`Olá ${firstName}! Vi nossa compatibilidade no SkillSwap e gostaria de trocar mentorias esta semana.`}
                    className="input-academic text-xs resize-none leading-relaxed"
                  />
                  {state.fieldErrors?.message && (
                    <p
                      role="alert"
                      className="text-xs text-danger-ink mt-1.5 font-medium"
                    >
                      {state.fieldErrors.message[0]}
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
                    {isPending ? "Enviando..." : "Enviar Proposta"}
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
