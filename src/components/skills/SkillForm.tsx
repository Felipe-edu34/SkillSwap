"use client";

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
      className="academic-card rounded-3xl p-6 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-edge pb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta-ink block">
            Cadastro de Competência
          </span>
          <h2
            id="add-skill-heading"
            className="text-lg font-display font-bold text-ink mt-0.5"
          >
            Adicionar Habilidade ao Portfólio Acadêmico
          </h2>
        </div>

        {/* Seletor Visual e Acessível de Papel: Ensina vs Quer Aprender */}
        <div
          role="group"
          aria-label="Tipo de vínculo com a competência"
          className="inline-flex rounded-full p-1 bg-stone border border-edge self-start"
        >
          <button
            type="button"
            aria-pressed={selectedType === "TEACH"}
            onClick={() => setSelectedType("TEACH")}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ease-fluid ${
              selectedType === "TEACH"
                ? "bg-olive text-white shadow-xs"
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
                ? "bg-terracotta text-white shadow-xs"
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
          className="p-3.5 rounded-2xl bg-olive-soft border border-olive-border text-olive-ink text-xs flex items-start gap-2.5"
        >
          <CheckCircle2
            className="w-4 h-4 text-olive-ink shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{state.message}</span>
        </div>
      )}

      <form ref={formRef} action={formAction} className="space-y-4">
        <input type="hidden" name="type" value={selectedType} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Nome da Habilidade com Datalist do Catálogo */}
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

          {/* Categoria Acadêmica */}
          <div>
            <label htmlFor="category" className="label-academic">
              Área / Categoria Acadêmica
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

          {/* Nível de Proficiência */}
          <div>
            <label htmlFor="level" className="label-academic">
              {selectedType === "TEACH"
                ? "Meu Nível de Domínio"
                : "Meu Nível Atual no Tema"}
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
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mr-1">
              Catálogo rápido:
            </span>
            {catalogSkills.slice(0, 8).map((s) => {
              const isSelected =
                skillName.trim().toLowerCase() === s.name.toLowerCase();
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectCatalogSkill(s.name)}
                  className={`min-h-[36px] px-3.5 py-1 text-xs font-medium rounded-full border transition-colors ${
                    isSelected
                      ? "bg-terracotta-soft border-terracotta-border text-terracotta-ink font-semibold"
                      : "bg-stone/70 hover:bg-stone text-ink-secondary border-edge"
                  }`}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        )}

        <div>
          <label htmlFor="notes" className="label-academic">
            Ementa, Foco de Estudo ou Observações Metodológicas
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={2}
            placeholder={
              selectedType === "TEACH"
                ? "Ex.: Posso auxiliar com listas práticas, estruturação de projetos, conversação ou revisão de artigos..."
                : "Ex.: Busco desenvolver base prática para leitura de artigos ou aplicação no meu TCC..."
            }
            className="input-academic resize-none leading-relaxed"
          />
          {state.fieldErrors?.notes && (
            <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
              {state.fieldErrors.notes[0]}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end pt-1">
          <button
            type="submit"
            disabled={isPending}
            className={selectedType === "TEACH" ? "btn-olive" : "btn-primary"}
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            {isPending
              ? "Registrando no Portfólio..."
              : selectedType === "TEACH"
              ? "Registrar Competência que Ensino"
              : "Registrar Competência que Quero Aprender"}
          </button>
        </div>
      </form>
    </section>
  );
}
