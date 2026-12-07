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

export default async function LandingPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Navegação Superior Institucional com Glassmorphism */}
      <header className="surface-glass sticky top-0 z-30 border-b border-edge/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <div className="w-10 h-10 rounded-2xl bg-terracotta flex items-center justify-center text-white shadow-xs">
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
              Explorar Catálogo
            </Link>

            <ThemeToggle />

            {user ? (
              <Link href="/matches" className="btn-primary text-xs sm:text-sm">
                Acessar Meu Painel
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
                  Criar Conta Acadêmica
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* Hero Section Editorial com gradiente terroso suave */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24 px-5 sm:px-6 border-b border-edge bg-gradient-to-b from-surface/70 via-canvas to-canvas">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-terracotta/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-0 w-[24rem] h-[24rem] rounded-full bg-olive/10 blur-3xl"
          />

          <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta-soft border border-terracotta-border text-terracotta-ink text-xs font-semibold">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>
                  Plataforma Colaborativa de Estudo & Mentoria entre Pares
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-ink leading-[1.15]">
                Compartilhe o que você domina. Aprenda o que impulsiona sua
                pesquisa.
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
                O <strong className="text-ink">SkillSwap</strong> conecta
                estudantes, pesquisadores e mentores em uma rede estruturada de
                reciprocidade intelectual — onde o conhecimento é a única moeda
                de troca.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {user ? (
                  <Link
                    href="/matches"
                    className="btn-primary px-6 py-3 text-base"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Ver Meus Matches Acadêmicos
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/register"
                      className="btn-primary px-6 py-3 text-base"
                    >
                      Começar Agora Gratuitamente
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/login"
                      className="btn-secondary px-5 py-3 text-base"
                    >
                      Entrar com Conta Demo
                    </Link>
                  </>
                )}
                <Link
                  href="/discover"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-terracotta-ink hover:underline px-3 py-2 rounded-full"
                >
                  Consultar catálogo público
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-edge text-xs text-ink-secondary">
                <div>
                  <dt className="font-display font-bold text-lg text-ink tabular-nums">
                    100% Gratuito
                  </dt>
                  <dd className="mt-0.5">Sem taxas ou mensalidades</dd>
                </div>
                <div>
                  <dt className="font-display font-bold text-lg text-ink">
                    Match Recíproco
                  </dt>
                  <dd className="mt-0.5">Algoritmo por área & Haversine</dd>
                </div>
                <div>
                  <dt className="font-display font-bold text-lg text-ink tabular-nums">
                    6 Etapas Certificadas
                  </dt>
                  <dd className="mt-0.5">Histórico com avaliação por pares</dd>
                </div>
              </dl>
            </div>

            {/* Card Demonstrativo Glassmorphism: Caso Real Felipe <-> Maria */}
            <div className="lg:col-span-5">
              <div className="surface-glass-strong rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-edge pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta-ink block">
                      Exemplo Real de Reciprocidade
                    </span>
                    <h2 className="text-base sm:text-lg font-display font-bold text-ink mt-0.5">
                      Compatibilidade Direta Identificada
                    </h2>
                  </div>
                  <span className="badge-teach tabular-nums shrink-0">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    98% Match
                  </span>
                </div>

                {/* Card Felipe */}
                <div className="bg-surface border border-edge rounded-2xl p-4 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-ink">
                        Felipe Eduardo
                      </p>
                      <p className="text-xs text-ink-muted">
                        Sistemas de Informação — UFRN • Natal, RN
                      </p>
                    </div>
                    <span
                      className="badge-pending tabular-nums"
                      aria-label="Avaliação média 5.0 de 5 estrelas"
                    >
                      <Star
                        className="w-3.5 h-3.5 fill-ochre-vivid text-ochre-vivid"
                        aria-hidden="true"
                      />
                      5.0
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-teach">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      Ensina: Python
                      <span className="inline-flex items-center gap-0.5 opacity-90">
                        <SignalHigh className="w-3 h-3" aria-hidden="true" />
                        Avançado
                      </span>
                    </span>
                    <span className="badge-learn">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Quer aprender: Inglês
                    </span>
                  </div>
                </div>

                {/* Indicador Central de Troca */}
                <div className="flex items-center justify-center gap-3 text-xs font-semibold text-terracotta-ink">
                  <div className="h-px bg-edge flex-1" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-edge shadow-xs">
                    <ArrowLeftRight
                      className="w-3.5 h-3.5 text-terracotta-ink"
                      aria-hidden="true"
                    />
                    Intercâmbio sem custo financeiro
                  </span>
                  <div className="h-px bg-edge flex-1" aria-hidden="true" />
                </div>

                {/* Card Maria */}
                <div className="bg-surface border border-edge rounded-2xl p-4 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-ink">
                        Maria Clara Vasconcelos
                      </p>
                      <p className="text-xs text-ink-muted">
                        Letras Inglês — UFRN • Natal, RN
                      </p>
                    </div>
                    <span
                      className="badge-pending tabular-nums"
                      aria-label="Avaliação média 5.0 de 5 estrelas"
                    >
                      <Star
                        className="w-3.5 h-3.5 fill-ochre-vivid text-ochre-vivid"
                        aria-hidden="true"
                      />
                      5.0
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-teach">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      Ensina: Inglês
                      <span className="inline-flex items-center gap-0.5 opacity-90">
                        <SignalHigh className="w-3 h-3" aria-hidden="true" />
                        Avançado
                      </span>
                    </span>
                    <span className="badge-learn">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Quer aprender: Python
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary pt-1">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <MapPin
                      className="w-3.5 h-3.5 text-olive-ink"
                      aria-hidden="true"
                    />
                    Distância no campus: ~0.5 km (Bônus Geográfico)
                  </span>
                  <span className="font-semibold text-olive-ink">
                    Sessão Presencial / Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metodologia em 3 Passos */}
        <section
          aria-labelledby="methodology-heading"
          className="py-16 px-5 sm:px-6 max-w-6xl mx-auto space-y-10"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-ink">
              Metodologia Pedagógica
            </span>
            <h2
              id="methodology-heading"
              className="text-2xl sm:text-3xl font-display font-bold text-ink"
            >
              Como funciona a troca de conhecimentos em 3 etapas
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Um fluxo transparente pensado para organizar o aprendizado
              colaborativo com rigor acadêmico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="academic-card academic-card-hover rounded-3xl p-7 space-y-4">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-2xl bg-olive-soft border border-olive-border text-olive-ink flex items-center justify-center font-display font-bold tabular-nums"
              >
                01
              </div>
              <h3 className="text-lg font-display font-bold text-ink">
                Estruture seu Portfólio Acadêmico
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Cadastre as competências que você domina (
                <span className="text-olive-ink font-semibold">Ensina</span>) e
                os tópicos que busca desenvolver (
                <span className="text-terracotta-ink font-semibold">
                  Quer Aprender
                </span>
                ), indicando seu nível de proficiência.
              </p>
            </article>

            <article className="academic-card academic-card-hover rounded-3xl p-7 space-y-4">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-2xl bg-terracotta-soft border border-terracotta-border text-terracotta-ink flex items-center justify-center font-display font-bold tabular-nums"
              >
                02
              </div>
              <h3 className="text-lg font-display font-bold text-ink">
                Encontre Pares Recíprocos
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Nosso motor de compatibilidade cruza interesses complementares,
                categorias correlatas e proximidade geográfica via fórmula de
                Haversine para sugerir mentores ideais.
              </p>
            </article>

            <article className="academic-card academic-card-hover rounded-3xl p-7 space-y-4">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-2xl bg-ochre-soft border border-ochre-border text-ochre-ink flex items-center justify-center font-display font-bold tabular-nums"
              >
                03
              </div>
              <h3 className="text-lg font-display font-bold text-ink">
                Agende Sessões & Certifique seu Histórico
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Avance pelos 6 estágios da troca, agende encontros online ou
                presenciais integrados ao Google Calendar e construa seu
                histórico acadêmico avaliado por pares.
              </p>
            </article>
          </div>
        </section>
      </main>

      {/* Destaques de Governança da Plataforma */}
      <footer className="py-10 px-5 sm:px-6 bg-surface border-t border-edge mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <CheckCircle2
                className="w-4 h-4 text-olive-ink"
                aria-hidden="true"
              />
              Stepper Pedagógico de 6 Estados
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <Calendar
                className="w-4 h-4 text-terracotta-ink"
                aria-hidden="true"
              />
              Exportação Google Calendar & .ICS
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <Award className="w-4 h-4 text-ochre-ink" aria-hidden="true" />
              Certificação de Histórico de Aprendizagem
            </span>
          </div>

          <p className="text-xs text-ink-muted text-center md:text-right">
            © {new Date().getFullYear()} SkillSwap — Rede Acadêmica de Troca de
            Conhecimentos.
          </p>
        </div>
      </footer>
    </div>
  );
}
