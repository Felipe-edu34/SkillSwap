"use client";

/**
 * ============================================================================
 * COMPONENTE DE NAVEGAÇÃO LATERAL (Sidebar Acadêmica)
 * Referência Pedagógica: Receitas 14, 15 (<Link> de next/link) e 18 (useState)
 * ============================================================================
 * Renderiza o menu fixo em desktop e o drawer acessível em mobile (fecha com Esc).
 * Utiliza `usePathname()` para destacar a rota ativa, exibe contador de trocas
 * pendentes e aciona a Server Action `logoutAction` no rodapé.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Sparkles,
  Compass,
  GraduationCap,
  ArrowLeftRight,
  Calendar,
  UserCheck,
  LogOut,
  Menu,
  X,
  LogIn,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";

export interface SidebarUser {
  id: string;
  name: string;
  email: string;
  institutionOrArea?: string | null;
  city?: string | null;
}

interface SidebarProps {
  user: SidebarUser | null;
  pendingExchangesCount: number;
}

export default function Sidebar({ user, pendingExchangesCount }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const closeDrawerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeDrawerRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      mobileToggleRef.current?.focus();
    }
  }, [mobileOpen]);

  const navItems = [
    {
      label: "Matches",
      href: "/matches",
      icon: Sparkles,
      hint: "Pares por reciprocidade acadêmica e proximidade",
    },
    {
      label: "Explorar",
      href: "/discover",
      icon: Compass,
      hint: "Catálogo de colegas e disciplinas",
    },
    {
      label: "Competências",
      href: "/skills",
      icon: GraduationCap,
      hint: "O que você ensina e quer aprender",
    },
    {
      label: "Trocas",
      href: "/exchanges",
      icon: ArrowLeftRight,
      badge: pendingExchangesCount > 0 ? pendingExchangesCount : undefined,
      hint: "Propostas, etapas e avaliações",
    },
    {
      label: "Agenda",
      href: "/calendar",
      icon: Calendar,
      hint: "Sessões online e presenciais",
    },
  ];

  if (user) {
    navItems.push({
      label: "Meu Histórico",
      href: `/profiles/${user.id}`,
      icon: UserCheck,
      hint: "Currículo de trocas certificadas",
    });
  }

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const renderSidebarContent = (isMobileDrawer: boolean) => (
    <div className="flex flex-col h-full bg-surface/80 backdrop-blur-lg supports-[not(backdrop-filter:blur(12px))]:bg-surface border-r border-edge w-68 lg:w-64 select-none">
      {/* Cabeçalho Institucional da Marca */}
      <div className="p-5 border-b border-edge flex items-center justify-between gap-2">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <div className="w-10 h-10 rounded-2xl bg-brand flex items-center justify-center text-white shadow-xs group-hover:bg-brand-hover transition-colors">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="text-lg font-display font-bold text-ink tracking-tight block leading-none">
              SkillSwap
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-muted mt-1 block">
              Rede Acadêmica
            </span>
          </div>
        </Link>

        {isMobileDrawer && (
          <button
            ref={closeDrawerRef}
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu de navegação"
            className="btn-icon"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Menu Principal Enxuto e Orientado a Ícones */}
      <nav
        aria-label="Menu principal da plataforma"
        className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.hint}
              aria-current={active ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between min-h-[46px] px-3 py-2 rounded-2xl text-sm transition-all duration-200 ease-fluid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                active
                  ? "bg-brand text-white font-semibold shadow-xs"
                  : "text-ink-secondary hover:bg-surface-hover hover:text-ink font-medium"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-mist text-ink-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  aria-label={`${item.badge} ${
                    item.badge === 1 ? "troca pendente" : "trocas pendentes"
                  }`}
                  className={`ml-2 px-2.5 py-0.5 text-xs font-bold rounded-full tabular-nums shrink-0 ${
                    active
                      ? "bg-white text-brand-ink"
                      : "bg-amber-soft text-amber-ink border border-amber-border"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Rodapé com Credencial Acadêmica do Estudante Logado */}
      <div className="p-4 border-t border-edge bg-mist/60">
        {user ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-brand-soft border border-brand-border text-brand-ink font-display font-bold text-xs flex items-center justify-center shrink-0"
              >
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-ink truncate">
                  {user.name}
                </p>
                <p className="text-[11px] text-ink-muted truncate">
                  {user.institutionOrArea || user.email}
                </p>
              </div>
            </div>

            <form action={logoutAction}>
              <button
                type="submit"
                className="btn-secondary w-full text-xs py-2"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sair
              </button>
            </form>
          </div>
        ) : (
          <Link href="/login" className="btn-primary w-full text-xs py-2">
            <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
            Entrar
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Botão Mobile */}
      <div className="lg:hidden fixed top-3 left-4 z-50">
        <button
          ref={mobileToggleRef}
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={
            mobileOpen
              ? "Fechar menu de navegação"
              : "Abrir menu de navegação"
          }
          className="surface-glass inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full text-ink hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Drawer Mobile */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação móvel"
          className="lg:hidden fixed inset-0 z-40 flex"
        >
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 flex animate-fade-slide">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* Sidebar Fixa Desktop */}
      <aside className="hidden lg:flex lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {renderSidebarContent(false)}
      </aside>
    </>
  );
}
