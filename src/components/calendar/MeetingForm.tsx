"use client";

/**
 * ============================================================================
 * FORMULÁRIO DE AGENDAMENTO ONLINE / PRESENCIAL (MeetingForm)
 * Referência Pedagógica: Receitas 18 (useState + Geolocation) e 20 (Server Actions)
 * ============================================================================
 * Permite agendar encontros presenciais (capturando GPS do navegador e calculando
 * distância Haversine até o colega) ou online (link da sala virtual), submetendo
 * à Server Action `createMeetingAction`.
 */

import { useActionState, useState } from "react";
import {
  createMeetingAction,
  type MeetingActionState,
} from "@/actions/meetings";
import {
  calculateHaversineDistanceKm,
  formatDistanceKm,
} from "@/lib/geolocation";
import {
  CalendarPlus,
  Video,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Info,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

export interface SchedulableExchangeOption {
  id: string;
  partnerName: string;
  partnerCity: string | null;
  partnerLat: number | null;
  partnerLng: number | null;
  offeredSkillName: string;
  requestedSkillName: string;
}

interface MeetingFormProps {
  exchanges: SchedulableExchangeOption[];
  defaultExchangeId?: string;
  currentUserLat: number | null;
  currentUserLng: number | null;
}

const initialState: MeetingActionState = {};

export default function MeetingForm({
  exchanges,
  defaultExchangeId,
  currentUserLat,
  currentUserLng,
}: MeetingFormProps) {
  const [state, formAction, isPending] = useActionState(
    createMeetingAction,
    initialState
  );

  const [selectedExchangeId, setSelectedExchangeId] = useState(
    defaultExchangeId || exchanges[0]?.id || ""
  );
  const [mode, setMode] = useState<"ONLINE" | "PRESENCIAL">("PRESENCIAL");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    currentUserLat && currentUserLng
      ? { lat: currentUserLat, lng: currentUserLng }
      : null
  );
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoNotice, setGeoNotice] = useState<string | null>(null);

  const selectedExchange = exchanges.find(
    (ex) => ex.id === selectedExchangeId
  );

  const distanceToPartnerKm =
    selectedExchange && coords
      ? calculateHaversineDistanceKm(
          coords.lat,
          coords.lng,
          selectedExchange.partnerLat,
          selectedExchange.partnerLng
        )
      : selectedExchange
      ? calculateHaversineDistanceKm(
          currentUserLat,
          currentUserLng,
          selectedExchange.partnerLat,
          selectedExchange.partnerLng
        )
      : null;

  const handleCaptureBrowserLocation = () => {
    if (!("geolocation" in navigator)) {
      setGeoNotice("Geolocalização não suportada pelo navegador.");
      return;
    }

    setGeoLoading(true);
    setGeoNotice(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
        setGeoLoading(false);
        setGeoNotice("Coordenadas capturadas.");
      },
      () => {
        setGeoLoading(false);
        setGeoNotice("Não foi possível obter o GPS. Mantendo perfil.");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(15, 0, 0, 0);
  const defaultDateTime = new Date(
    tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);

  if (exchanges.length === 0) {
    return (
      <div
        role="status"
        className="academic-card rounded-3xl p-5 bg-amber-soft/75 border-amber-border text-xs sm:text-sm text-amber-ink flex items-center gap-3"
      >
        <Info className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="font-medium text-ink">
          Confirme uma troca no <strong>Painel de Trocas</strong> para liberar
          o agendamento de encontros.
        </span>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="schedule-meeting-heading"
      className="academic-card rounded-3xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-edge pb-3.5">
        <div className="flex items-center gap-2">
          <CalendarPlus
            className="w-5 h-5 text-brand-ink shrink-0"
            aria-hidden="true"
          />
          <h2
            id="schedule-meeting-heading"
            className="text-base sm:text-lg font-display font-bold text-ink"
          >
            Novo Encontro
          </h2>
        </div>

        {/* Seletor Acessível de Modalidade: PRESENCIAL vs ONLINE */}
        <div
          role="group"
          aria-label="Modalidade do encontro"
          className="inline-flex rounded-full p-1 bg-mist border border-edge self-start"
        >
          <button
            type="button"
            aria-pressed={mode === "PRESENCIAL"}
            onClick={() => setMode("PRESENCIAL")}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ease-fluid ${
              mode === "PRESENCIAL"
                ? "bg-sage text-white shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Presencial
          </button>
          <button
            type="button"
            aria-pressed={mode === "ONLINE"}
            onClick={() => setMode("ONLINE")}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ease-fluid ${
              mode === "ONLINE"
                ? "bg-brand text-white shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <Video className="w-3.5 h-3.5" aria-hidden="true" />
            Online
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

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="mode" value={mode} />
        <input type="hidden" name="latitude" value={coords?.lat ?? ""} />
        <input type="hidden" name="longitude" value={coords?.lng ?? ""} />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          <div className="md:col-span-6">
            <label htmlFor="exchangeId" className="label-academic">
              Troca
            </label>
            <select
              id="exchangeId"
              name="exchangeId"
              value={selectedExchangeId}
              onChange={(e) => setSelectedExchangeId(e.target.value)}
              className="input-academic"
            >
              {exchanges.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.partnerName} — ({ex.offeredSkillName} ↔{" "}
                  {ex.requestedSkillName})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="scheduledAt" className="label-academic">
              Data e Horário
            </label>
            <input
              id="scheduledAt"
              name="scheduledAt"
              type="datetime-local"
              required
              defaultValue={defaultDateTime}
              className="input-academic tabular-nums"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="durationMinutes" className="label-academic">
              Duração
            </label>
            <select
              id="durationMinutes"
              name="durationMinutes"
              defaultValue="60"
              className="input-academic tabular-nums"
            >
              <option value="30">30 min</option>
              <option value="45">45 min</option>
              <option value="60">60 min</option>
              <option value="90">90 min</option>
              <option value="120">120 min</option>
            </select>
          </div>
        </div>

        {mode === "PRESENCIAL" ? (
          <div className="p-4 rounded-2xl bg-sage-soft/60 border border-sage-border space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
              <div className="md:col-span-8">
                <label htmlFor="locationName" className="label-academic">
                  Local (Campus / Biblioteca / Sala)
                </label>
                <input
                  id="locationName"
                  name="locationName"
                  type="text"
                  required
                  aria-invalid={Boolean(state.fieldErrors?.locationName)}
                  placeholder="Ex.: Biblioteca Central — Sala 2"
                  className="input-academic bg-surface"
                />
                {state.fieldErrors?.locationName && (
                  <p
                    role="alert"
                    className="text-xs text-danger-ink mt-1.5 font-medium"
                  >
                    {state.fieldErrors.locationName[0]}
                  </p>
                )}
              </div>

              <div className="md:col-span-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCaptureBrowserLocation}
                  disabled={geoLoading}
                  className="btn-secondary w-full text-xs bg-surface"
                >
                  {geoLoading ? (
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <MapPin
                      className="w-4 h-4 text-sage-ink"
                      aria-hidden="true"
                    />
                  )}
                  Capturar GPS
                </button>
                <InfoPopover
                  label="Para que serve capturar GPS"
                  title="Cálculo Haversine"
                  compact
                >
                  Calcula a distância exata entre o local do encontro e o
                  colega sem expor endereços pessoais.
                </InfoPopover>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              {coords && (
                <span className="text-sage-ink font-medium tabular-nums">
                  GPS: {coords.lat}, {coords.lng}
                </span>
              )}

              {distanceToPartnerKm !== null && selectedExchange && (
                <span className="badge-teach tabular-nums py-0.5">
                  Até {selectedExchange.partnerName.split(" ")[0]}:{" "}
                  {formatDistanceKm(distanceToPartnerKm)}
                </span>
              )}
            </div>

            <div role="status" aria-live="polite">
              {geoNotice && (
                <p className="text-[11px] text-sage-ink font-medium">
                  {geoNotice}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-brand-soft/60 border border-brand-border space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="meetingUrl" className="label-academic">
                  Link da Sala Virtual
                </label>
                <input
                  id="meetingUrl"
                  name="meetingUrl"
                  type="url"
                  required
                  aria-invalid={Boolean(state.fieldErrors?.meetingUrl)}
                  defaultValue="https://meet.google.com/skw-acad-room"
                  placeholder="https://meet.google.com/..."
                  className="input-academic bg-surface"
                />
                {state.fieldErrors?.meetingUrl && (
                  <p
                    role="alert"
                    className="text-xs text-danger-ink mt-1.5 font-medium"
                  >
                    {state.fieldErrors.meetingUrl[0]}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="locationNameOnline" className="label-academic">
                  Plataforma / Título (Opcional)
                </label>
                <input
                  id="locationNameOnline"
                  name="locationName"
                  type="text"
                  defaultValue="Sala Virtual Google Meet"
                  className="input-academic bg-surface"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button type="submit" disabled={isPending} className="btn-primary text-xs">
            <CalendarPlus className="w-4 h-4" aria-hidden="true" />
            {isPending ? "Agendando..." : "Confirmar Agendamento"}
          </button>
        </div>
      </form>
    </section>
  );
}
