/**
 * ============================================================================
 * PÁGINA DE LOGIN / ACESSO ACADÊMICO (Rota: /login)
 * Referência Pedagógica: Receitas 13 (Páginas) e 16 (await searchParams)
 * ============================================================================
 * Server Component que recupera eventual `callbackUrl` da URL (enviado pelo
 * `middleware.ts` ao bloquear uma rota privada) e monta o `<LoginForm />`.
 */

import Link from "next/link";
import { BookOpen, ArrowLeft } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import ThemeToggle from "@/components/layout/ThemeToggle";

export const metadata = {
  title: "Acesso Acadêmico",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  // Desestruturação assíncrona de searchParams no Next.js 15 (Receita 16)
  const resolvedParams = await searchParams;

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <header className="px-5 sm:px-6 py-4 flex items-center justify-between max-w-4xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold text-ink-secondary hover:text-ink hover:bg-surface-hover transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Início
        </Link>
        <ThemeToggle />
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col justify-center py-6 px-5 sm:px-6 focus:outline-none"
      >
        <div className="max-w-md w-full mx-auto space-y-6">
          <div className="text-center space-y-2">
            <Link
              href="/"
              aria-label="Página inicial do SkillSwap"
              className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand text-white shadow-xs mx-auto hover:bg-brand-hover transition-colors"
            >
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </Link>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink pt-1">
              Entrar no SkillSwap
            </h1>
            <p className="text-xs sm:text-sm text-ink-secondary">
              Acesse seus matches, competências e mentorias.
            </p>
          </div>

          <div className="surface-glass-strong rounded-3xl p-6 sm:p-8">
            <LoginForm callbackUrl={resolvedParams.callbackUrl} />

            <div className="mt-6 pt-5 border-t border-edge text-center text-xs text-ink-secondary">
              Novo por aqui?{" "}
              <Link
                href="/register"
                className="font-semibold text-brand-ink hover:underline inline-flex items-center min-h-[36px]"
              >
                Criar perfil acadêmico
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
