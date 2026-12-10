"use client";

/**
 * ============================================================================
 * BARRA SUPERIOR CONTEXTUAL (Topbar)
 * Referência Pedagógica: Receitas 14 (Componentes) e 15 (Layout + <Link>)
 * ============================================================================
 * Identifica a rota ativa via `usePathname()`, exibe título da seção com
 * explicação sob demanda (`InfoPopover`), alerta de trocas pendentes, dados
 * institucionais do usuário logado e alternador de tema (`ThemeToggle`).
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, MapPin, GraduationCap, PlusCircle } from "lucide-react";
import type { SidebarUser } from "./Sidebar";
import ThemeToggle from "./ThemeToggle";
import InfoPopover from "@/components/ui/InfoPopover";

interface TopbarProps {
  user: SidebarUser | null;
  pendingExchangesCount: number;
}

const SECTION_META: Record<
  string,
  { title: string; subtitle: string }
> = {
  "/matches": {
    title: "Matches Acadêmicos",
    subtitle:
      "Pares ordenados por reciprocidade direta de conhecimentos, afinidade de área e proximidade geográfica (Haversine).",
  },
  "/discover": {
    title: "Catálogo da Rede",
    subtitle:
      "Pesquise estudantes, pesquisadores e habilidades disponíveis para intercâmbio.",
  },
  "/skills": {
    title: "Competências",
    subtitle:
      "Gerencie as disciplinas que você pode ensinar e os temas que deseja aprender.",
  },
  "/exchanges": {
    title: "Painel de Trocas",
    subtitle:
      "Acompanhe o progresso nas 6 etapas, aceite solicitações e registre avaliações.",
  },
  "/calendar": {
    title: "Agenda Acadêmica",
    subtitle:
      "Sessões online e presenciais com exportação para Google Calendar e arquivo .ics.",
  },
};

export default function Topbar({ user, pendingExchangesCount }: TopbarProps) {
  const pathname = usePathname();

  const currentSection =
    SECTION_META[pathname] ||
    (pathname.startsWith("/profiles/")
      ? {
          title: "Currículo Acadêmico",
          subtitle:
            "Competências certificadas pela comunidade, trocas concluídas e pareceres.",
        }
      : {
          title: "SkillSwap Acadêmico",
          subtitle: "Aprendizado colaborativo baseado em reciprocidade.",
        });

  return (
    <header className="surface-glass sticky top-0 z-30 border-b border-edge/80 px-5 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 pl-12 lg:pl-0">
        <div className="flex items-center gap-2 min-w-0">
          <p className="text-base sm:text-lg font-display font-bold text-ink truncate">
            {currentSection.title}
          </p>
          <InfoPopover
            label={`Sobre a seção ${currentSection.title}`}
            title={currentSection.title}
            align="left"
            compact
          >
            {currentSection.subtitle}
          </InfoPopover>
        </div>

        <div className="flex items-center gap-2.5">
          {pendingExchangesCount > 0 && (
            <Link
              href="/exchanges"
              aria-label={`${pendingExchangesCount} ${
                pendingExchangesCount === 1
                  ? "troca pendente"
                  : "trocas pendentes"
              }`}
              title="Solicitações ou avaliações pendentes"
              className="badge-pending min-h-[44px] px-3.5 hover:bg-amber-border/40 transition-colors tabular-nums"
            >
              <Bell className="w-4 h-4 text-amber-ink shrink-0" aria-hidden="true" />
              <span>{pendingExchangesCount}</span>
              <span className="hidden sm:inline">
                {pendingExchangesCount === 1 ? "pendente" : "pendentes"}
              </span>
            </Link>
          )}

          {user ? (
            <div className="hidden md:flex items-center gap-2.5 pl-2.5 border-l border-edge text-xs text-ink-secondary">
              {user.institutionOrArea && (
                <span
                  title={user.institutionOrArea}
                  className="inline-flex items-center gap-1.5 font-medium text-ink"
                >
                  <GraduationCap
                    className="w-4 h-4 text-brand-ink shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate max-w-[200px]">
                    {user.institutionOrArea}
                  </span>
                </span>
              )}
              {user.city && (
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {user.city}
                </span>
              )}
            </div>
          ) : (
            <Link href="/register" className="btn-primary text-xs px-4">
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              Criar Conta
            </Link>
          )}

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
