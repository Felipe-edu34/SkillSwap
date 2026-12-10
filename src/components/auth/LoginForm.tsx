"use client";

/**
 * ============================================================================
 * FORMULÁRIO INTERATIVO DE LOGIN (LoginForm)
 * Referência Pedagógica: Receitas 18 (Client + useState) e 20 (Server Actions)
 * ============================================================================
 * Conecta o formulário à Server Action `loginAction` via `useActionState`,
 * exibe mensagens de validação retornadas pelo Zod e oferece botões de
 * preenchimento rápido para as contas de demonstração do seed (Felipe e Maria).
 */

import { useActionState, useState } from "react";
import { loginAction, type AuthActionState } from "@/actions/auth";
import {
  LogIn,
  AlertCircle,
  Sparkles,
  Lock,
  Mail,
  CheckCircle2,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

const initialState: AuthActionState = {};

interface LoginFormProps {
  callbackUrl?: string;
}

export default function LoginForm({ callbackUrl = "/matches" }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );
  const [email, setEmail] = useState("felipe@skillswap.edu.br");
  const [password, setPassword] = useState("123456");

  const fillDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword("123456");
  };

  const isFelipe = email === "felipe@skillswap.edu.br";
  const isMaria = email === "maria@skillswap.edu.br";

  return (
    <div className="space-y-5">
      {/* Seletor Rápido Compacto de Contas Demo */}
      <div className="p-3.5 rounded-2xl bg-mist/70 border border-edge space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Contas Demo
          </span>
          <InfoPopover
            label="Informações sobre as contas demo"
            title="Perfis de Teste (Seed)"
            compact
          >
            Clique em um perfil para preencher e-mail e senha automaticamente:
            Felipe (Python ↔ Inglês) e Maria (Inglês ↔ Python).
          </InfoPopover>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={isFelipe}
            onClick={() => fillDemoAccount("felipe@skillswap.edu.br")}
            className={`text-left px-3.5 py-2.5 min-h-[48px] rounded-2xl border text-xs transition-all duration-200 ease-fluid flex items-center justify-between gap-2 ${
              isFelipe
                ? "bg-surface border-brand ring-2 ring-brand/20 text-ink shadow-xs font-semibold"
                : "bg-surface/75 border-edge text-ink-secondary hover:bg-surface"
            }`}
          >
            <span className="truncate">Felipe Eduardo</span>
            {isFelipe && (
              <CheckCircle2
                className="w-4 h-4 text-brand shrink-0"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            aria-pressed={isMaria}
            onClick={() => fillDemoAccount("maria@skillswap.edu.br")}
            className={`text-left px-3.5 py-2.5 min-h-[48px] rounded-2xl border text-xs transition-all duration-200 ease-fluid flex items-center justify-between gap-2 ${
              isMaria
                ? "bg-surface border-brand ring-2 ring-brand/20 text-ink shadow-xs font-semibold"
                : "bg-surface/75 border-edge text-ink-secondary hover:bg-surface"
            }`}
          >
            <span className="truncate">Maria Clara</span>
            {isMaria && (
              <CheckCircle2
                className="w-4 h-4 text-brand shrink-0"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="callbackUrl" value={callbackUrl} />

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

        <div>
          <label htmlFor="email" className="label-academic">
            E-mail
          </label>
          <div className="relative">
            <Mail
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(state.fieldErrors?.email)}
              aria-describedby={
                state.fieldErrors?.email ? "login-email-error" : undefined
              }
              placeholder="nome@universidade.edu.br"
              className="input-academic pl-10"
            />
          </div>
          {state.fieldErrors?.email && (
            <p
              id="login-email-error"
              role="alert"
              className="text-xs text-danger-ink mt-1.5 font-medium"
            >
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="label-academic">
            Senha
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(state.fieldErrors?.password)}
              aria-describedby={
                state.fieldErrors?.password
                  ? "login-password-error"
                  : undefined
              }
              placeholder="••••••••"
              className="input-academic pl-10"
            />
          </div>
          {state.fieldErrors?.password && (
            <p
              id="login-password-error"
              role="alert"
              className="text-xs text-danger-ink mt-1.5 font-medium"
            >
              {state.fieldErrors.password[0]}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn-primary w-full mt-2"
        >
          <LogIn className="w-4 h-4" aria-hidden="true" />
          {isPending ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
