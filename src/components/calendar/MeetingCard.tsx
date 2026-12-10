"use client";

/**
 * ============================================================================
 * CARD DE ENCONTRO AGENDADO COM GOOGLE CALENDAR & .ICS (MeetingCard)
 * Referência Pedagógica: Receitas 14, 18, 19 (Download .ics) e 20 (Delete Action)
 * ============================================================================
 * Exibe data, horário, modalidade, distância Haversine entre os participantes,
 * link direto "Adicionar ao Google Calendar", download `.ICS` (`/api/calendar/[id]/ics`)
 * e cancelamento em 2 cliques (`deleteMeetingAction`).
 */

import { useState, useTransition } from "react";
import Link from "next/link";
import { deleteMeetingAction } from "@/actions/meetings";
import { formatDistanceKm } from "@/lib/geolocation";
import {
  Calendar,
  Clock,
  Video,
  MapPin,
  ExternalLink,
  Download,
  Trash2,
  ArrowLeftRight,
} from "lucide-react";

export interface MeetingCardItem {
  id: string;
  exchangeId: string;
  scheduledAt: string;
  durationMinutes: number;
  mode: "ONLINE" | "PRESENCIAL";
  locationName: string | null;
  meetingUrl: string | null;
  latitude: number | null;
  longitude: number | null;
  googleCalendarLink: string;
  partner: {
    id: string;
    name: string;
    institutionOrArea: string | null;
    city: string | null;
  };
  offeredSkillName: string;
  requestedSkillName: string;
  distanceBetweenParticipantsKm: number | null;
}

export default function MeetingCard({ item }: { item: MeetingCardItem }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, startTransition] = useTransition();

  const dateObj = new Date(item.scheduledAt);
  const isOnline = item.mode === "ONLINE";

  const handleDelete = () => {
    startTransition(async () => {
      await deleteMeetingAction(item.id);
    });
  };

  return (
    <article
      className={`academic-card rounded-2xl p-5 space-y-4 border-l-4 ${
        isOnline ? "border-l-brand" : "border-l-sage"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`${isOnline ? "badge-learn" : "badge-teach"} py-0.5`}>
              {isOnline ? (
                <Video className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {isOnline ? "Online" : "Presencial"}
            </span>

            <span className="badge-neutral text-[11px] py-0.5 tabular-nums">
              <Calendar
                className="w-3.5 h-3.5 text-brand-ink"
                aria-hidden="true"
              />
              {dateObj.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary tabular-nums">
              <Clock className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
              {dateObj.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              ({item.durationMinutes} min)
            </span>
          </div>

          <h3 className="text-base font-display font-bold text-ink pt-0.5 flex flex-wrap items-center gap-2">
            <span>{item.offeredSkillName}</span>
            <ArrowLeftRight
              className="w-3.5 h-3.5 text-ink-muted"
              aria-hidden="true"
            />
            <span>{item.requestedSkillName}</span>
          </h3>

          <p className="text-xs text-ink-secondary">
            <Link
              href={`/profiles/${item.partner.id}`}
              className="font-semibold text-brand-ink hover:underline"
            >
              {item.partner.name}
            </Link>
            {item.partner.institutionOrArea
              ? ` • ${item.partner.institutionOrArea}`
              : ""}
          </p>
        </div>

        {!confirmDelete && (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            aria-label={`Cancelar encontro de ${item.offeredSkillName} com ${item.partner.name}`}
            title="Cancelar encontro"
            className="btn-icon shrink-0 hover:text-danger-ink hover:bg-danger-soft"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {confirmDelete && (
        <div
          role="alertdialog"
          aria-label="Confirmar cancelamento do encontro"
          className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-2xl bg-danger-soft border border-danger-border text-xs"
        >
          <span className="font-semibold text-danger-ink">
            Cancelar esta sessão?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="btn-secondary min-h-[38px] px-3.5 py-1.5 text-xs"
            >
              Manter
            </button>
            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDelete}
              className="inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-full bg-danger text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {isDeleting ? "Cancelando..." : "Confirmar"}
            </button>
          </div>
        </div>
      )}

      {/* Local / Sala Virtual */}
      <div className="px-3.5 py-2.5 rounded-2xl bg-mist/60 border border-edge text-xs flex flex-wrap items-center justify-between gap-2">
        {isOnline ? (
          <>
            <span className="text-ink font-medium">
              {item.locationName || "Sala Virtual"}
            </span>
            {item.meetingUrl && (
              <a
                href={item.meetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand-ink hover:underline"
              >
                Acessar Sala
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </>
        ) : (
          <>
            <span className="text-ink font-medium flex items-center gap-1.5">
              <MapPin
                className="w-3.5 h-3.5 text-sage-ink shrink-0"
                aria-hidden="true"
              />
              {item.locationName || "Campus Universitário"}
            </span>
            {item.distanceBetweenParticipantsKm !== null && (
              <span className="text-sage-ink font-semibold tabular-nums">
                ~{formatDistanceKm(item.distanceBetweenParticipantsKm)}
              </span>
            )}
          </>
        )}
      </div>

      {/* Exportação */}
      <div className="pt-2 border-t border-edge flex flex-wrap items-center justify-end gap-2">
        <a
          href={item.googleCalendarLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-xs py-2 px-3.5"
        >
          <Calendar className="w-3.5 h-3.5 text-brand-ink" aria-hidden="true" />
          Google Calendar
          <ExternalLink className="w-3 h-3 text-ink-muted" aria-hidden="true" />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>

        <a
          href={`/api/calendar/${item.id}/ics`}
          download={`skillswap-encontro-${item.id}.ics`}
          className="btn-primary text-xs py-2 px-3.5"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          .ICS
        </a>
      </div>
    </article>
  );
}
