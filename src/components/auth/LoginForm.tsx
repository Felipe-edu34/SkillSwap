"use client";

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
    <div className="space-y-6">
      {/* Seletor Rápido de Contas Acadêmicas do Seed */}
      <div className="p-4 rounded-2xl bg-stone/70 border border-edge space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-terracotta-ink">
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Acesso Rápido de Demonstração (Seed Acadêmico)</span>
        </div>
        <p className="text-xs text-ink-secondary leading-relaxed">
          Selecione um estudante para preencher automaticamente as credenciais:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
          <button
            type="button"
            aria-pressed={isFelipe}
            onClick={() => fillDemoAccount("felipe@skillswap.edu.br")}
            className={`text-left p-3 min-h-[56px] rounded-2xl border text-xs transition-all duration-200 ease-fluid flex items-start justify-between gap-2 ${
              isFelipe
                ? "bg-surface border-terracotta ring-2 ring-terracotta/25 text-ink shadow-xs"
                : "bg-surface/75 border-edge text-ink-secondary hover:bg-surface hover:border-edge-strong/60"
            }`}
          >
            <div className="min-w-0">
              <span className="font-semibold block text-ink">
                Felipe Eduardo (UFRN)
              </span>
              <span className="text-[11px] text-ink-muted block mt-0.5">
                Ensina Python • Aprende Inglês
              </span>
            </div>
            {isFelipe && (
              <CheckCircle2
                className="w-4 h-4 text-terracotta shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            aria-pressed={isMaria}
            onClick={() => fillDemoAccount("maria@skillswap.edu.br")}
            className={`text-left p-3 min-h-[56px] rounded-2xl border text-xs transition-all duration-200 ease-fluid flex items-start justify-between gap-2 ${
              isMaria
                ? "bg-surface border-terracotta ring-2 ring-terracotta/25 text-ink shadow-xs"
                : "bg-surface/75 border-edge text-ink-secondary hover:bg-surface hover:border-edge-strong/60"
            }`}
          >
            <div className="min-w-0">
              <span className="font-semibold block text-ink">
                Maria Clara (UFRN)
              </span>
              <span className="text-[11px] text-ink-muted block mt-0.5">
                Ensina Inglês • Aprende Python
              </span>
            </div>
            {isMaria && (
              <CheckCircle2
                className="w-4 h-4 text-terracotta shrink-0 mt-0.5"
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
            E-mail Acadêmico ou Pessoal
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
            Senha de Acesso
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
          {isPending ? "Autenticando..." : "Entrar no Ambiente Acadêmico"}
        </button>
      </form>
    </div>
  );
}
