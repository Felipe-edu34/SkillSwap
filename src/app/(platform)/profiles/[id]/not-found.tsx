/**
 * ============================================================================
 * PÁGINA 404 DEDICADA PARA PERFIS INEXISTENTES (`/profiles/[id]/not-found.tsx`)
 * ============================================================================
 * Acionada automaticamente quando `profiles/[id]/page.tsx` invoca `notFound()`.
 */

import Link from "next/link";
import { UserX, Compass } from "lucide-react";

export default function ProfileNotFound() {
  return (
    <div className="surface-glass-strong rounded-3xl p-10 text-center max-w-lg mx-auto my-8 space-y-5">
      <div className="w-14 h-14 rounded-2xl bg-amber-soft border border-amber-border text-amber-ink flex items-center justify-center mx-auto">
        <UserX className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <span className="badge-neutral">Registro Inexistente</span>
        <h1 className="text-2xl font-display font-bold text-ink">
          Estudante ou mentor não localizado
        </h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          O perfil solicitado não está mais ativo na rede SkillSwap.
        </p>
      </div>
      <Link href="/discover" className="btn-primary text-xs">
        <Compass className="w-4 h-4" aria-hidden="true" />
        Voltar ao Catálogo
      </Link>
    </div>
  );
}
