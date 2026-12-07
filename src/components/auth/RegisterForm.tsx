"use client";

import { useActionState, useState } from "react";
import { registerAction, type AuthActionState } from "@/actions/auth";
import {
  UserPlus,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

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
        setGeoMessage(
          "Coordenadas capturadas para cálculo de proximidade (Haversine)."
        );
      },
      () => {
        setGeoStatus("error");
        setGeoMessage(
          "Permissão de localização negada. Você ainda pode se cadastrar normalmente informando sua cidade."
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
            aria-describedby={
              state.fieldErrors?.name ? "register-name-error" : undefined
            }
            placeholder="Ex.: Ana Beatriz Costa"
            className="input-academic"
          />
          {state.fieldErrors?.name && (
            <p
              id="register-name-error"
              role="alert"
              className="text-xs text-danger-ink mt-1.5 font-medium"
            >
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="label-academic">
            E-mail Institucional ou Pessoal
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? "register-email-error" : undefined
            }
            placeholder="ana.costa@ufrn.edu.br"
            className="input-academic"
          />
          {state.fieldErrors?.email && (
            <p
              id="register-email-error"
              role="alert"
              className="text-xs text-danger-ink mt-1.5 font-medium"
            >
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="institutionOrArea" className="label-academic">
            Curso / Área — Instituição
          </label>
          <input
            id="institutionOrArea"
            name="institutionOrArea"
            type="text"
            required
            aria-invalid={Boolean(state.fieldErrors?.institutionOrArea)}
            aria-describedby={
              state.fieldErrors?.institutionOrArea
                ? "register-inst-error"
                : undefined
            }
            placeholder="Ex.: Ciência da Computação — UFRN"
            className="input-academic"
          />
          {state.fieldErrors?.institutionOrArea && (
            <p
              id="register-inst-error"
              role="alert"
              className="text-xs text-danger-ink mt-1.5 font-medium"
            >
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
            aria-describedby={
              state.fieldErrors?.city ? "register-city-error" : undefined
            }
            placeholder="Ex.: Natal, RN"
            className="input-academic"
          />
          {state.fieldErrors?.city && (
            <p
              id="register-city-error"
              role="alert"
              className="text-xs text-danger-ink mt-1.5 font-medium"
            >
              {state.fieldErrors.city[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="password" className="label-academic">
          Senha de Acesso
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          aria-invalid={Boolean(state.fieldErrors?.password)}
          aria-describedby={
            state.fieldErrors?.password
              ? "register-password-hint register-password-error"
              : "register-password-hint"
          }
          placeholder="••••••••"
          className="input-academic"
        />
        <p id="register-password-hint" className="text-[11px] text-ink-muted mt-1">
          Use ao menos 6 caracteres para proteger sua credencial acadêmica.
        </p>
        {state.fieldErrors?.password && (
          <p
            id="register-password-error"
            role="alert"
            className="text-xs text-danger-ink mt-1 font-medium"
          >
            {state.fieldErrors.password[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="bio" className="label-academic">
          Resumo Acadêmico & Objetivos de Estudo (Opcional)
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={3}
          placeholder="Conte brevemente sobre sua área de pesquisa, projetos atuais e o que gostaria de trocar com colegas..."
          className="input-academic resize-none leading-relaxed"
        />
        {state.fieldErrors?.bio && (
          <p
            role="alert"
            className="text-xs text-danger-ink mt-1.5 font-medium"
          >
            {state.fieldErrors.bio[0]}
          </p>
        )}
      </div>

      {/* Geolocalização Opcional para Bônus Haversine */}
      <div className="p-4 rounded-2xl bg-stone/70 border border-edge space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-ink block">
              Proximidade para Encontros Presenciais (Opcional)
            </span>
            <span className="text-[11px] text-ink-muted leading-relaxed block mt-0.5">
              Permite priorizar colegas do mesmo campus ou cidade no algoritmo
              de match.
            </span>
          </div>
          <button
            type="button"
            onClick={handleCaptureLocation}
            disabled={geoStatus === "loading"}
            className="btn-secondary text-xs py-2 px-4 shrink-0"
          >
            {geoStatus === "loading" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <MapPin
                className="w-3.5 h-3.5 text-terracotta-ink"
                aria-hidden="true"
              />
            )}
            {coords ? "Atualizar Coordenadas" : "Capturar Localização"}
          </button>
        </div>

        <input type="hidden" name="latitude" value={coords?.lat ?? ""} />
        <input type="hidden" name="longitude" value={coords?.lng ?? ""} />

        <div role="status" aria-live="polite">
          {geoStatus === "success" && coords && (
            <p className="text-xs text-olive-ink font-medium flex items-center gap-1.5 tabular-nums">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {geoMessage} ({coords.lat}, {coords.lng})
              </span>
            </p>
          )}

          {geoStatus === "error" && (
            <p className="text-xs text-ochre-ink flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{geoMessage}</span>
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="btn-primary w-full mt-2"
      >
        <UserPlus className="w-4 h-4" aria-hidden="true" />
        {isPending
          ? "Criando Perfil Acadêmico..."
          : "Concluir Cadastro e Configurar Competências"}
      </button>
    </form>
  );
}
