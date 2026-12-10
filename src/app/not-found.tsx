/**
 * ============================================================================
 * PÁGINA GLOBAL DE ERRO 404 (`not-found.tsx`)
 * ============================================================================
 * Renderizada automaticamente pelo App Router quando o usuário acessa uma URL
 * inexistente ou quando um Server Component chama `notFound()`.
 */

import Link from "next/link";
import { BookOpen, Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-canvas flex items-center justify-center p-6 focus:outline-none"
    >
      <div className="surface-glass-strong rounded-3xl max-w-lg w-full p-8 text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-brand-soft border border-brand-border flex items-center justify-center text-brand-ink">
          <BookOpen className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <span className="badge-neutral tabular-nums">Erro 404</span>
          <h1 className="text-2xl font-display font-bold text-ink">
            Página não encontrada
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            O endereço acessado não corresponde a uma rota ou perfil ativo na
            plataforma.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/discover" className="btn-primary">
            <Compass className="w-4 h-4" aria-hidden="true" />
            Explorar Catálogo
          </Link>
          <Link href="/" className="btn-secondary">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Início
          </Link>
        </div>
      </div>
    </main>
  );
}
