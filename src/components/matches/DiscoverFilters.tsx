import Form from "next/form";
import Link from "next/link";
import { Search, Filter, RotateCcw } from "lucide-react";

interface DiscoverFiltersProps {
  currentQuery: string;
  currentCategory: string;
  currentType: string;
  categories: string[];
}

/**
 * Formulário de Pesquisa e Filtragem via URL searchParams (Receitas 16 e 17).
 * Utiliza o componente <Form action="/discover"> de "next/form" ensinado na Receita 17,
 * realizando navegação client-side para atualizar os searchParams sem recarregar o layout.
 */
export default function DiscoverFilters({
  currentQuery,
  currentCategory,
  currentType,
  categories,
}: DiscoverFiltersProps) {
  const hasActiveFilters =
    Boolean(currentQuery) || Boolean(currentCategory) || Boolean(currentType);

  return (
    <section
      aria-label="Filtros de busca do catálogo"
      className="surface-glass-strong rounded-3xl p-5 sm:p-6 space-y-4"
    >
      <Form
        action="/discover"
        className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
      >
        {/* Busca textual por habilidade, mentor, curso ou cidade */}
        <div className="md:col-span-5">
          <label htmlFor="idSearchQuery" className="label-academic">
            Pesquisar Disciplina, Mentor ou Instituição
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="idSearchQuery"
              name="q"
              type="text"
              defaultValue={currentQuery}
              placeholder="Ex.: Python, Inglês, Cálculo, UFRN..."
              className="input-academic pl-10"
            />
          </div>
        </div>

        {/* Filtro por Categoria Acadêmica */}
        <div className="md:col-span-3">
          <label htmlFor="idCategoryFilter" className="label-academic">
            Área / Categoria
          </label>
          <select
            id="idCategoryFilter"
            name="category"
            defaultValue={currentCategory}
            className="input-academic"
          >
            <option value="">Todas as áreas acadêmicas</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por Modalidade (Ensina / Quer Aprender) */}
        <div className="md:col-span-2">
          <label htmlFor="idTypeFilter" className="label-academic">
            Papel na Disciplina
          </label>
          <select
            id="idTypeFilter"
            name="type"
            defaultValue={currentType}
            className="input-academic"
          >
            <option value="">Ensina ou Aprende</option>
            <option value="TEACH">Pode Ensinar</option>
            <option value="LEARN">Quer Aprender</option>
          </select>
        </div>

        {/* Botões de Ação */}
        <div className="md:col-span-2 flex items-center gap-2">
          <button type="submit" className="btn-primary w-full">
            <Filter className="w-4 h-4" aria-hidden="true" />
            Filtrar
          </button>
          {hasActiveFilters && (
            <Link
              href="/discover"
              aria-label="Limpar filtros de pesquisa"
              title="Limpar filtros"
              className="btn-secondary min-w-[44px] px-3"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </Form>

      {/* Atalhos Rápidos de Categoria via <Link> (Receita 15) */}
      <nav
        aria-label="Atalhos por área de estudo"
        className="flex flex-wrap items-center gap-2 pt-3 border-t border-edge"
      >
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mr-1">
          Áreas de estudo:
        </span>
        <Link
          href="/discover"
          aria-current={!currentCategory ? "true" : undefined}
          className={`inline-flex items-center min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            !currentCategory
              ? "bg-terracotta text-white shadow-xs"
              : "bg-stone/75 text-ink-secondary hover:bg-stone hover:text-ink border border-edge"
          }`}
        >
          Todas
        </Link>
        {categories.map((cat) => {
          const active =
            currentCategory.toLowerCase() === cat.toLowerCase();
          return (
            <Link
              key={cat}
              href={`/discover?category=${encodeURIComponent(cat)}${
                currentType ? `&type=${encodeURIComponent(currentType)}` : ""
              }${currentQuery ? `&q=${encodeURIComponent(currentQuery)}` : ""}`}
              aria-current={active ? "true" : undefined}
              className={`inline-flex items-center min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                active
                  ? "bg-terracotta text-white shadow-xs"
                  : "bg-stone/75 text-ink-secondary hover:bg-stone hover:text-ink border border-edge"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </nav>
    </section>
  );
}
