/**
 * ============================================================================
 * PÁGINA INICIAL / LANDING PAGE INSTITUCIONAL (Rota: /)
 * Referência Pedagógica: Receita 13 (Next.js: aplicação e páginas)
 * ============================================================================
 * Server Component raiz que verifica se o usuário já possui sessão ativa
 * (`getCurrentUser`), apresenta a metodologia do SkillSwap em 3 passos com
 * revelação progressiva (`InfoPopover`) e exibe o exemplo real Felipe <-> Maria.
 */

import Link from "next/link";
import {
  BookOpen,
  ArrowLeftRight,
  GraduationCap,
  Sparkles,
  Calendar,
  Award,
  CheckCircle2,
  ArrowRight,
  Compass,
  MapPin,
  Star,
  SignalHigh,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import ThemeToggle from "@/components/layout/ThemeToggle";
import InfoPopover from "@/components/ui/InfoPopover";

export default async function LandingPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Navegação Superior Institucional com Glassmorphism */}
      <header className="surface-glass sticky top-0 z-30 border-b border-edge/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="w-10 h-10 rounded-2xl bg-brand flex items-center justify-center text-white shadow-xs">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xl font-display font-bold text-ink tracking-tight block leading-none">
                SkillSwap
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted block mt-0.5">
                Intercâmbio Acadêmico
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegação institucional"
            className="flex items-center gap-2.5 sm:gap-3"
          >
            <Link
              href="/discover"
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-hover transition-colors"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              Catálogo
            </Link>

            <ThemeToggle />

            {user ? (
              <Link href="/matches" className="btn-primary text-xs sm:text-sm">
                Meu Painel
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn-secondary text-xs sm:text-sm px-4"
                >
                  Entrar
                </Link>
                <Link
                  href="/register"
                  className="btn-primary text-xs sm:text-sm px-4 sm:px-5"
                >
                  Criar Conta
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* Hero Section Minimalista com Gradiente Azul/Verde Sereno */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24 px-5 sm:px-6 border-b border-edge bg-gradient-to-b from-surface/75 via-canvas to-canvas">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-brand/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-0 w-[24rem] h-[24rem] rounded-full bg-sage/10 blur-3xl"
          />

          <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand-border text-brand-ink text-xs font-semibold">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Mentoria entre Pares • Sem Custo</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-ink leading-[1.15]">
                Compartilhe o que domina. Aprenda o que impulsiona sua pesquisa.
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl">
                Rede colaborativa onde estudantes e mentores trocam
                conhecimentos com reciprocidade e foco nos estudos.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {user ? (
                  <Link
                    href="/matches"
                    className="btn-primary px-6 py-3 text-base"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Ver Matches
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/register"
                      className="btn-primary px-6 py-3 text-base"
                    >
                      Começar Agora
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/login"
                      className="btn-secondary px-5 py-3 text-base"
                    >
                      Conta Demo
                    </Link>
                  </>
                )}
                <Link
                  href="/discover"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-brand-ink hover:underline px-3 py-2 rounded-full"
                >
                  Explorar catálogo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Indicadores Compactos com Revelação Sob Demanda (i) */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-edge">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-edge text-xs font-semibold text-ink">
                  <CheckCircle2
                    className="w-4 h-4 text-sage-ink"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">100% Gratuito</span>
                  <InfoPopover
                    label="Detalhes sobre gratuidade"
                    title="Sem taxas financeiras"
                    compact
                    align="left"
                  >
                    O intercâmbio acadêmico ocorre exclusivamente por
                    reciprocidade de conhecimentos, sem cobranças ou
                    mensalidades.
                  </InfoPopover>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-edge text-xs font-semibold text-ink">
                  <Sparkles
                    className="w-4 h-4 text-brand-ink"
                    aria-hidden="true"
                  />
                  <span>Match Haversine</span>
                  <InfoPopover
                    label="Detalhes sobre o algoritmo de match"
                    title="Motor de Compatibilidade"
                    compact
                    align="left"
                  >
                    Cruza habilidades recíprocas, áreas correlatas e distância
                    geográfica no campus pela fórmula de Haversine.
                  </InfoPopover>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-edge text-xs font-semibold text-ink">
                  <Award
                    className="w-4 h-4 text-amber-ink"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">6 Etapas</span>
                  <InfoPopover
                    label="Detalhes sobre o fluxo de 6 etapas"
                    title="Ciclo Certificado"
                    compact
                    align="left"
                  >
                    Acompanhamento desde a solicitação inicial até a avaliação
                    por pares registrada no Histórico Acadêmico.
                  </InfoPopover>
                </div>
              </div>
            </div>

            {/* Card Demonstrativo Glassmorphism: Felipe <-> Maria */}
            <div className="lg:col-span-5">
              <div className="surface-glass-strong rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-edge pb-3.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <h2 className="text-base font-display font-bold text-ink truncate">
                      Reciprocidade Direta
                    </h2>
                    <InfoPopover
                      label="Explicação do exemplo de reciprocidade"
                      title="Como este par foi formado"
                      compact
                    >
                      Felipe ensina Python (que Maria busca) e Maria ensina
                      Inglês (que Felipe busca), com bônus de proximidade no
                      mesmo campus (~0.5 km).
                    </InfoPopover>
                  </div>
                  <span className="badge-teach tabular-nums shrink-0">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    98%
                  </span>
                </div>

                {/* Card Felipe */}
                <div className="bg-surface border border-edge rounded-2xl p-4 space-y-2.5 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-ink truncate">
                        Felipe Eduardo
                      </p>
                      <p className="text-xs text-ink-muted truncate">
                        BSI — UFRN • Natal
                      </p>
                    </div>
                    <span
                      className="badge-pending tabular-nums shrink-0"
                      aria-label="Avaliação 5.0"
                    >
                      <Star
                        className="w-3.5 h-3.5 fill-amber-vivid text-amber-vivid"
                        aria-hidden="true"
                      />
                      5.0
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="badge-teach">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      Python
                      <SignalHigh className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span className="badge-learn">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Inglês
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <div className="h-px bg-edge flex-1" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-surface border border-edge flex items-center justify-center text-brand-ink shadow-xs"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                  </span>
                  <div className="h-px bg-edge flex-1" aria-hidden="true" />
                </div>

                {/* Card Maria */}
                <div className="bg-surface border border-edge rounded-2xl p-4 space-y-2.5 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-ink truncate">
                        Maria Clara
                      </p>
                      <p className="text-xs text-ink-muted truncate">
                        Letras Inglês — UFRN • Natal
                      </p>
                    </div>
                    <span
                      className="badge-pending tabular-nums shrink-0"
                      aria-label="Avaliação 5.0"
                    >
                      <Star
                        className="w-3.5 h-3.5 fill-amber-vivid text-amber-vivid"
                        aria-hidden="true"
                      />
                      5.0
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="badge-teach">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      Inglês
                      <SignalHigh className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span className="badge-learn">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Python
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-ink-secondary pt-1">
                  <span className="inline-flex items-center gap-1.5 tabular-nums font-medium">
                    <MapPin
                      className="w-3.5 h-3.5 text-sage-ink"
                      aria-hidden="true"
                    />
                    ~0.5 km
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sage-ink font-semibold">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    Presencial / Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metodologia em 3 Passos Compactos */}
        <section
          aria-labelledby="methodology-heading"
          className="py-14 px-5 sm:px-6 max-w-6xl mx-auto space-y-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="methodology-heading"
              className="text-2xl sm:text-3xl font-display font-bold text-ink"
            >
              Como funciona em 3 passos
            </h2>
            <InfoPopover
              label="Mais sobre a metodologia pedagógica"
              title="Rigor Acadêmico"
              triggerText="Metodologia"
            >
              Fluxo estruturado para organizar sessões de mentoria entre pares
              sem custos financeiros e com certificação no histórico.
            </InfoPopover>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="academic-card academic-card-hover rounded-3xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink flex items-center justify-center"
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
                <InfoPopover label="Detalhes do passo 1" title="Passo 1: Portfólio" compact>
                  Cadastre competências que domina (Ensina) e temas que deseja
                  desenvolver (Quer Aprender), indicando seu nível.
                </InfoPopover>
              </div>
              <h3 className="text-base font-display font-bold text-ink">
                1. Monte seu portfólio
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Defina o que pode ensinar e o que busca aprender.
              </p>
            </article>

            <article className="academic-card academic-card-hover rounded-3xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-2xl bg-brand-soft border border-brand-border text-brand-ink flex items-center justify-center"
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <InfoPopover label="Detalhes do passo 2" title="Passo 2: Compatibilidade" compact>
                  O algoritmo cruza interesses complementares, categorias e
                  distância Haversine para ranquear os melhores pares.
                </InfoPopover>
              </div>
              <h3 className="text-base font-display font-bold text-ink">
                2. Encontre pares ideais
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Receba sugestões por reciprocidade e proximidade.
              </p>
            </article>

            <article className="academic-card academic-card-hover rounded-3xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-2xl bg-amber-soft border border-amber-border text-amber-ink flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5" />
                </div>
                <InfoPopover label="Detalhes do passo 3" title="Passo 3: Agenda e Histórico" compact>
                  Avance pelas 6 etapas da troca, exporte sessões para Google
                  Calendar ou .ICS e receba avaliações por pares.
                </InfoPopover>
              </div>
              <h3 className="text-base font-display font-bold text-ink">
                3. Agende e certifique
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Sincronize sessões e registre seu histórico acadêmico.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="py-8 px-5 sm:px-6 bg-surface border-t border-edge mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center justify-center gap-5 text-ink-secondary font-medium">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sage-ink" aria-hidden="true" />
              6 Etapas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-ink" aria-hidden="true" />
              Google Calendar & .ICS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-ink" aria-hidden="true" />
              Histórico Certificado
            </span>
          </div>
          <p>© {new Date().getFullYear()} SkillSwap Acadêmico.</p>
        </div>
      </footer>
    </div>
  );
}
