"use client";

/**
 * ============================================================================
 * CARD DE COMPETÊNCIA COM EDIÇÃO E REMOÇÃO (CRUD Update & Delete — /skills)
 * Referência Pedagógica: Receitas 14 (Props), 18 (useState) e 20 (Server Actions)
 * ============================================================================
 * Exibe nível com ícones não cromáticos (SignalLow/Medium/High), ementa sob
 * demanda via `InfoPopover`, edição inline (`updateUserSkillAction`) e exclusão
 * com confirmação em 2 passos (`deleteUserSkillAction`).
 */

import { useActionState, useState, useTransition } from "react";
import {
  updateUserSkillAction,
  deleteUserSkillAction,
  type SkillActionState,
} from "@/actions/skills";
import {
  Pencil,
  Trash2,
  Check,
  BookOpen,
  GraduationCap,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

export interface UserSkillItem {
  id: string;
  type: "TEACH" | "LEARN";
  level: "INICIANTE" | "INTERMEDIARIO" | "AVANCADO";
  notes: string | null;
  skill: {
    id: string;
    name: string;
    category: string;
    description: string | null;
  };
}

const LEVEL_META: Record<
  UserSkillItem["level"],
  { label: string; Icon: typeof SignalLow }
> = {
  INICIANTE: { label: "Iniciante", Icon: SignalLow },
  INTERMEDIARIO: { label: "Intermediário", Icon: SignalMedium },
  AVANCADO: { label: "Avançado", Icon: SignalHigh },
};

const initialState: SkillActionState = {};

export default function UserSkillCard({ item }: { item: UserSkillItem }) {
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, startDeleteTransition] = useTransition();
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [updateState, updateFormAction, isUpdating] = useActionState(
    async (prev: SkillActionState, formData: FormData) => {
      const res = await updateUserSkillAction(prev, formData);
      if (res.success) {
        setIsEditing(false);
      }
      return res;
    },
    initialState
  );

  const handleDelete = () => {
    setDeleteError(null);
    startDeleteTransition(async () => {
      const result = await deleteUserSkillAction(item.id);
      if (result.error) {
        setDeleteError(result.error);
        setConfirmDelete(false);
      }
    });
  };

  const isTeach = item.type === "TEACH";
  const levelInfo = LEVEL_META[item.level];
  const LevelIcon = levelInfo.Icon;
  const detailsText = item.notes || item.skill.description;

  return (
    <article
      className={`academic-card rounded-2xl p-4 sm:p-5 space-y-3 border-l-4 ${
        isTeach ? "border-l-sage" : "border-l-brand"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="badge-neutral text-[11px] py-0.5">
              {item.skill.category}
            </span>
            <span className={`${isTeach ? "badge-teach" : "badge-learn"} py-0.5`}>
              {isTeach ? (
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isTeach ? "Ensina" : "Aprende"}</span>
              <span aria-hidden="true">•</span>
              <LevelIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{levelInfo.label}</span>
            </span>
          </div>

          <h3 className="text-base font-display font-bold text-ink">
            {item.skill.name}
          </h3>
        </div>

        {/* Ações: (i) Ementa sob demanda + Editar + Remover */}
        {!isEditing && (
          <div className="flex items-center gap-1 shrink-0">
            {detailsText && (
              <InfoPopover
                label={`Ver ementa de ${item.skill.name}`}
                title={`Ementa — ${item.skill.name}`}
              >
                {detailsText}
              </InfoPopover>
            )}

            <button
              type="button"
              onClick={() => {
                setIsEditing(true);
                setConfirmDelete(false);
              }}
              aria-label={`Editar competência ${item.skill.name}`}
              title="Editar nível ou observações"
              className="btn-icon"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
            </button>

            {!confirmDelete && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label={`Remover competência ${item.skill.name}`}
                title="Remover competência"
                className="btn-icon hover:text-danger-ink hover:bg-danger-soft"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {confirmDelete && !isEditing && (
        <div
          role="alertdialog"
          aria-label={`Confirmar remoção de ${item.skill.name}`}
          className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-2xl bg-danger-soft border border-danger-border text-xs"
        >
          <span className="font-semibold text-danger-ink">
            Remover &ldquo;{item.skill.name}&rdquo;?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="btn-secondary min-h-[38px] px-3.5 py-1.5 text-xs"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDelete}
              className="inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-full bg-danger text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {isDeleting ? "Removendo..." : "Confirmar"}
            </button>
          </div>
        </div>
      )}

      {deleteError && (
        <p
          role="alert"
          className="text-xs text-danger-ink bg-danger-soft px-3.5 py-2 rounded-xl border border-danger-border"
        >
          {deleteError}
        </p>
      )}

      {isEditing && (
        <form
          action={updateFormAction}
          className="pt-3 border-t border-edge space-y-3"
        >
          <input type="hidden" name="userSkillId" value={item.id} />

          {updateState.error && (
            <p
              role="alert"
              className="text-xs text-danger-ink bg-danger-soft px-3 py-2 rounded-xl border border-danger-border"
            >
              {updateState.error}
            </p>
          )}

          <div>
            <label htmlFor={`level-${item.id}`} className="label-academic">
              Nível de Proficiência
            </label>
            <select
              id={`level-${item.id}`}
              name="level"
              defaultValue={item.level}
              className="input-academic text-xs"
            >
              <option value="INICIANTE">Iniciante</option>
              <option value="INTERMEDIARIO">Intermediário</option>
              <option value="AVANCADO">Avançado</option>
            </select>
          </div>

          <div>
            <label htmlFor={`notes-${item.id}`} className="label-academic">
              Observações / Ementa
            </label>
            <textarea
              id={`notes-${item.id}`}
              name="notes"
              rows={2}
              defaultValue={item.notes ?? ""}
              className="input-academic text-xs resize-none leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="btn-secondary min-h-[40px] py-1.5 px-4 text-xs"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="btn-primary min-h-[40px] py-1.5 px-4 text-xs"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {isUpdating ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      )}
    </article>
  );
}
