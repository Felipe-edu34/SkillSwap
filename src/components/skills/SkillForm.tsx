"use client";

/**
 * ============================================================================
 * FORMULÁRIO DE CADASTRO DE COMPETÊNCIAS (CRUD Create — /skills)
 * Referência Pedagógica: Receitas 18 (Client + useState) e 20 (Server Actions)
 * ============================================================================
 * Alterna entre `TEACH` (Posso Ensinar) e `LEARN` (Quero Aprender), oferece
 * sugestões rápidas do catálogo global e envia os dados para `createUserSkillAction`.
 */

import { useActionState, useState, useEffect, useRef } from "react";
import {
  createUserSkillAction,
  type SkillActionState,
} from "@/actions/skills";
import {
  PlusCircle,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

export interface CatalogSkillOption {
  id: string;
  name: string;
  category: string;
}

interface SkillFormProps {
  catalogSkills: CatalogSkillOption[];
}

const ACADEMIC_CATEGORIES = [
  "Programação",
  "Idiomas",
  "Matemática",
  "Design",
  "Humanidades",
  "Música",
  "Ciências Naturais",
  "Negócios & Gestão",
];

const initialState: SkillActionState = {};

export default function SkillForm({ catalogSkills }: SkillFormProps) {
  const [state, formAction, isPending] = useActionState(
    createUserSkillAction,
    initialState
  );

  const [selectedType, setSelectedType] = useState<"TEACH" | "LEARN">("TEACH");
  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState("Programação");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      setSkillName("");
      formRef.current?.reset();
    }
  }, [state]);

  const handleSelectCatalogSkill = (name: string) => {
    setSkillName(name);
    const matched = catalogSkills.find(
      (s) => s.name.toLowerCase() === name.toLowerCase()
    );
    if (matched) {
      setCategory(matched.category);
    }
  };

  return (
    <section
      aria-labelledby="add-skill-heading"
      className="academic-card rounded-3xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-edge pb-3.5">
        <div className="flex items-center gap-2">
          <PlusCircle
            className="w-5 h-5 text-brand-ink shrink-0"
            aria-hidden="true"
          />
          <h2
            id="add-skill-heading"
            className="text-base sm:text-lg font-display font-bold text-ink"
          >
            Adicionar Competência
          </h2>
        </div>

        {/* Seletor Visual e Acessível de Papel: Ensina vs Quer Aprender */}
        <div
          role="group"
          aria-label="Tipo de vínculo com a competência"
          className="inline-flex rounded-full p-1 bg-mist border border-edge self-start"
        >
          <button
            type="button"
            aria-pressed={selectedType === "TEACH"}
            onClick={() => setSelectedType("TEACH")}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ease-fluid ${
              selectedType === "TEACH"
                ? "bg-sage text-white shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
            Posso Ensinar
          </button>
          <button
            type="button"
            aria-pressed={selectedType === "LEARN"}
            onClick={() => setSelectedType("LEARN")}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ease-fluid ${
              selectedType === "LEARN"
                ? "bg-brand text-white shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Quero Aprender
          </button>
        </div>
      </div>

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

      {state.success && state.message && (
        <div
          role="status"
          aria-live="polite"
          className="p-3.5 rounded-2xl bg-sage-soft border border-sage-border text-sage-ink text-xs flex items-start gap-2.5"
        >
          <CheckCircle2
            className="w-4 h-4 text-sage-ink shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{state.message}</span>
        </div>
      )}

      <form ref={formRef} action={formAction} className="space-y-4">
        <input type="hidden" name="type" value={selectedType} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="skillName" className="label-academic">
              Disciplina ou Habilidade
            </label>
            <input
              id="skillName"
              name="skillName"
              type="text"
              list="catalog-skills-list"
              required
              value={skillName}
              onChange={(e) => handleSelectCatalogSkill(e.target.value)}
              aria-invalid={Boolean(state.fieldErrors?.skillName)}
              placeholder="Ex.: Python, Inglês, Cálculo..."
              className="input-academic"
            />
            <datalist id="catalog-skills-list">
              {catalogSkills.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.category}
                </option>
              ))}
            </datalist>
            {state.fieldErrors?.skillName && (
              <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
                {state.fieldErrors.skillName[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="label-academic">
              Área Acadêmica
            </label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-academic"
            >
              {ACADEMIC_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {state.fieldErrors?.category && (
              <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
                {state.fieldErrors.category[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="level" className="label-academic">
              {selectedType === "TEACH" ? "Domínio" : "Nível Atual"}
            </label>
            <select
              id="level"
              name="level"
              defaultValue={
                selectedType === "TEACH" ? "AVANCADO" : "INICIANTE"
              }
              className="input-academic"
            >
              <option value="INICIANTE">Iniciante</option>
              <option value="INTERMEDIARIO">Intermediário</option>
              <option value="AVANCADO">Avançado</option>
            </select>
          </div>
        </div>

        {/* Sugestões Rápidas do Catálogo */}
        {catalogSkills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mr-1">
              Sugestões:
            </span>
            {catalogSkills.slice(0, 8).map((s) => {
              const isSelected =
                skillName.trim().toLowerCase() === s.name.toLowerCase();
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectCatalogSkill(s.name)}
                  className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-full border transition-colors ${
                    isSelected
                      ? "bg-brand-soft border-brand-border text-brand-ink font-semibold"
                      : "bg-mist/70 hover:bg-mist text-ink-secondary border-edge"
                  }`}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        )}

        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <label htmlFor="notes" className="label-academic mb-0">
              Ementa / Observações (Opcional)
            </label>
            <InfoPopover
              label="Dicas de preenchimento da ementa"
              title="Exemplos de foco"
              compact
              align="left"
            >
              Indique tópicos específicos, ex.: &ldquo;Listas práticas de
              algoritmos&rdquo;, &ldquo;Conversação acadêmica&rdquo; ou
              &ldquo;Leitura de artigos para TCC&rdquo;.
            </InfoPopover>
          </div>
          <textarea
            id="notes"
            name="notes"
            rows={2}
            placeholder="Foco metodológico ou objetivos..."
            className="input-academic resize-none leading-relaxed"
          />
          {state.fieldErrors?.notes && (
            <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
              {state.fieldErrors.notes[0]}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={isPending}
            className={selectedType === "TEACH" ? "btn-sage" : "btn-primary"}
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            {isPending
              ? "Salvando..."
              : selectedType === "TEACH"
              ? "Adicionar para Ensinar"
              : "Adicionar para Aprender"}
          </button>
        </div>
      </form>
    </section>
  );
}
