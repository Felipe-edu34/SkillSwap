"use client";

/**
 * ============================================================================
 * FORMULÁRIO INTERATIVO DE CADASTRO COM GEOLOCALIZAÇÃO (RegisterForm)
 * Referência Pedagógica: Receitas 18 (Client + useState) e 20 (Server Actions)
 * ============================================================================
 * Submete os dados do novo estudante à Server Action `registerAction` via
 * `useActionState` e permite capturar latitude/longitude opcionais pela
 * Browser Geolocation API para o bônus de proximidade (Fórmula de Haversine).
 */

import { useActionState, useState } from "react";
import { registerAction, type AuthActionState } from "@/actions/auth";
import {
  UserPlus,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import InfoPopover from "@/components/ui/InfoPopover";

const initialState: AuthActionState = {};

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState
  );

  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [geoStatus, setGeoStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [geoMessage, setGeoMessage] = useState<string>("");

  const handleCaptureLocation = () => {
    if (!("geolocation" in navigator)) {
      setGeoStatus("error");
      setGeoMessage("Geolocalização não suportada neste navegador.");
      return;
    }

    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
        });
        setGeoStatus("success");
        setGeoMessage("Localização capturada.");
      },
      () => {
        setGeoStatus("error");
        setGeoMessage(
          "Permissão negada. O cadastro funciona normalmente apenas com a cidade."
        );
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <form action={formAction} className="space-y-4">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="label-academic">
            Nome Completo
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(state.fieldErrors?.name)}
            placeholder="Ex.: Ana Beatriz Costa"
            className="input-academic"
          />
          {state.fieldErrors?.name && (
            <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="label-academic">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            placeholder="ana.costa@ufrn.edu.br"
            className="input-academic"
          />
          {state.fieldErrors?.email && (
            <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="institutionOrArea" className="label-academic">
            Curso / Instituição
          </label>
          <input
            id="institutionOrArea"
            name="institutionOrArea"
            type="text"
            required
            aria-invalid={Boolean(state.fieldErrors?.institutionOrArea)}
            placeholder="Ex.: Computação — UFRN"
            className="input-academic"
          />
          {state.fieldErrors?.institutionOrArea && (
            <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
              {state.fieldErrors.institutionOrArea[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="city" className="label-academic">
            Cidade e UF
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            aria-invalid={Boolean(state.fieldErrors?.city)}
            placeholder="Ex.: Natal, RN"
            className="input-academic"
          />
          {state.fieldErrors?.city && (
            <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
              {state.fieldErrors.city[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-1.5 mb-1.5">
          <label htmlFor="password" className="label-academic mb-0">
            Senha
          </label>
          <InfoPopover
            label="Requisitos da senha"
            title="Segurança"
            compact
            align="left"
          >
            Mínimo de 6 caracteres para proteger sua credencial acadêmica.
          </InfoPopover>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          aria-invalid={Boolean(state.fieldErrors?.password)}
          placeholder="••••••••"
          className="input-academic"
        />
        {state.fieldErrors?.password && (
          <p role="alert" className="text-xs text-danger-ink mt-1 font-medium">
            {state.fieldErrors.password[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="bio" className="label-academic">
          Resumo Acadêmico (Opcional)
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={2}
          placeholder="Área de pesquisa, projetos atuais e interesses..."
          className="input-academic resize-none leading-relaxed"
        />
        {state.fieldErrors?.bio && (
          <p role="alert" className="text-xs text-danger-ink mt-1.5 font-medium">
            {state.fieldErrors.bio[0]}
          </p>
        )}
      </div>

      {/* Geolocalização Opcional Compacta com (i) */}
      <div className="p-3.5 rounded-2xl bg-mist/70 border border-edge space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin
              className="w-4 h-4 text-brand-ink shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-ink truncate">
              Proximidade no campus (Opcional)
            </span>
            <InfoPopover
              label="Por que informar coordenadas"
              title="Bônus Geográfico (Haversine)"
              compact
              align="left"
            >
              Suas coordenadas permitem priorizar colegas próximos para encontros
              presenciais sem expor seu endereço exato.
            </InfoPopover>
          </div>

          <button
            type="button"
            onClick={handleCaptureLocation}
            disabled={geoStatus === "loading"}
            className="btn-secondary text-xs py-1.5 px-3.5 shrink-0"
          >
            {geoStatus === "loading" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <MapPin className="w-3.5 h-3.5 text-brand-ink" aria-hidden="true" />
            )}
            {coords ? "Atualizar GPS" : "Capturar GPS"}
          </button>
        </div>

        <input type="hidden" name="latitude" value={coords?.lat ?? ""} />
        <input type="hidden" name="longitude" value={coords?.lng ?? ""} />

        <div role="status" aria-live="polite">
          {geoStatus === "success" && coords && (
            <p className="text-xs text-sage-ink font-medium flex items-center gap-1.5 tabular-nums">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {geoMessage} ({coords.lat}, {coords.lng})
              </span>
            </p>
          )}

          {geoStatus === "error" && (
            <p className="text-xs text-amber-ink flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{geoMessage}</span>
            </p>
          )}
        </div>
      </div>

      <button type="submit" disabled={isPending} className="btn-primary w-full">
        <UserPlus className="w-4 h-4" aria-hidden="true" />
        {isPending ? "Criando conta..." : "Concluir Cadastro"}
      </button>
    </form>
  );
}
