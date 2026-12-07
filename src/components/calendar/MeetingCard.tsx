"use client";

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
      className={`academic-card rounded-2xl p-5 sm:p-6 space-y-4 border-l-4 ${
        isOnline ? "border-l-terracotta" : "border-l-olive"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={isOnline ? "badge-learn" : "badge-teach"}>
              {isOnline ? (
                <Video className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {isOnline ? "Sessão Online" : "Encontro Presencial"}
            </span>

            <span className="badge-neutral text-[11px] tabular-nums">
              <Calendar
                className="w-3.5 h-3.5 text-terracotta-ink"
                aria-hidden="true"
              />
              {dateObj.toLocaleDateString("pt-BR", {
                weekday: "short",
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

          <h3 className="text-base font-display font-bold text-ink pt-1 flex flex-wrap items-center gap-2">
            <span>{item.offeredSkillName}</span>
            <ArrowLeftRight
              className="w-3.5 h-3.5 text-ink-muted"
              aria-hidden="true"
            />
            <span>{item.requestedSkillName}</span>
          </h3>

          <p className="text-xs text-ink-secondary">
            Com{" "}
            <Link
              href={`/profiles/${item.partner.id}`}
              className="font-semibold text-terracotta-ink hover:underline"
            >
              {item.partner.name}
            </Link>{" "}
            {item.partner.institutionOrArea
              ? `(${item.partner.institutionOrArea})`
              : ""}
          </p>
        </div>

        {/* Remoção com confirmação */}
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
            Cancelar esta sessão agendada?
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
              {isDeleting ? "Cancelando..." : "Confirmar cancelamento"}
            </button>
          </div>
        </div>
      )}

      {/* Detalhes do Local ou Sala Virtual + Distância Haversine */}
      <div className="p-3.5 rounded-2xl bg-stone/60 border border-edge text-xs space-y-1.5">
        {isOnline ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-ink font-medium">
              {item.locationName || "Videoconferência Acadêmica"}
            </span>
            {item.meetingUrl && (
              <a
                href={item.meetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-terracotta-ink hover:underline"
              >
                Acessar Sala Virtual
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-ink font-medium flex items-center gap-1.5">
              <MapPin
                className="w-3.5 h-3.5 text-olive-ink shrink-0"
                aria-hidden="true"
              />
              {item.locationName || "Campus Universitário"}
            </span>
            {item.distanceBetweenParticipantsKm !== null && (
              <span className="text-olive-ink font-semibold tabular-nums">
                Distância entre os participantes:{" "}
                {formatDistanceKm(item.distanceBetweenParticipantsKm)}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Ações de Exportação para Google Calendar e Arquivo .ICS */}
      <div className="pt-3 border-t border-edge flex flex-wrap items-center justify-end gap-2.5">
        <a
          href={item.googleCalendarLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-xs py-2 px-4"
        >
          <Calendar
            className="w-3.5 h-3.5 text-terracotta-ink"
            aria-hidden="true"
          />
          Adicionar ao Google Calendar
          <ExternalLink
            className="w-3 h-3 text-ink-muted"
            aria-hidden="true"
          />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>

        <a
          href={`/api/calendar/${item.id}/ics`}
          download={`skillswap-encontro-${item.id}.ics`}
          className="btn-primary text-xs py-2 px-4"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Baixar Arquivo .ICS
        </a>
      </div>
    </article>
  );
}
