"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, MapPin, GraduationCap, PlusCircle } from "lucide-react";
import type { SidebarUser } from "./Sidebar";
import ThemeToggle from "./ThemeToggle";

interface TopbarProps {
  user: SidebarUser | null;
  pendingExchangesCount: number;
}

const SECTION_META: Record<
  string,
  { title: string; subtitle: string }
> = {
  "/matches": {
    title: "Motor de Compatibilidade Acadêmica",
    subtitle:
      "Pares ordenados por reciprocidade direta de conhecimentos, afinidade de área e proximidade.",
  },
  "/discover": {
    title: "Catálogo de Mentores e Competências",
    subtitle:
      "Pesquise estudantes, pesquisadores e habilidades disponíveis para intercâmbio.",
  },
  "/skills": {
    title: "Portfólio de Competências",
    subtitle:
      "Gerencie as disciplinas que você pode ensinar e os temas que deseja aprender.",
  },
  "/exchanges": {
    title: "Painel Pedagógico de Trocas",
    subtitle:
      "Acompanhe o progresso nas 6 etapas, aceite solicitações e registre avaliações.",
  },
  "/calendar": {
    title: "Agenda Acadêmica de Encontros",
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
          title: "Histórico & Currículo Acadêmico",
          subtitle:
            "Competências certificadas pela comunidade, trocas concluídas e pareceres.",
        }
      : {
          title: "Ambiente Acadêmico SkillSwap",
          subtitle: "Aprendizado colaborativo baseado em reciprocidade.",
        });

  return (
    <header className="surface-glass sticky top-0 z-30 border-b border-edge/80 px-5 sm:px-6 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pl-12 lg:pl-0">
        <div className="min-w-0">
          <p className="text-base sm:text-lg font-display font-bold text-ink truncate">
            {currentSection.title}
          </p>
          <p className="text-xs text-ink-secondary leading-relaxed">
            {currentSection.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {pendingExchangesCount > 0 && (
            <Link
              href="/exchanges"
              className="badge-pending min-h-[44px] px-3.5 hover:bg-ochre-border/40 transition-colors tabular-nums"
              title="Solicitações ou avaliações pendentes"
            >
              <Bell className="w-4 h-4 text-ochre-ink shrink-0" aria-hidden="true" />
              <span>
                {pendingExchangesCount}{" "}
                {pendingExchangesCount === 1
                  ? "troca pendente"
                  : "trocas pendentes"}
              </span>
            </Link>
          )}

          {user ? (
            <div className="hidden md:flex items-center gap-3 pl-3 border-l border-edge text-xs text-ink-secondary">
              {user.institutionOrArea && (
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <GraduationCap
                    className="w-4 h-4 text-terracotta-ink shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate max-w-[220px]">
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
              Criar Conta Acadêmica
            </Link>
          )}

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
