/**
 * ============================================================================
 * PÁGINA DA AGENDA ACADÊMICA DE ENCONTROS (Rota: /calendar)
 * Referência Pedagógica: Receitas 16 (await searchParams), 20 e Google Calendar
 * ============================================================================
 * Server Component protegido que lê `?exchangeId=` opcional da URL, carrega
 * trocas `CONFIRMADA`/`EM_ANDAMENTO` para agendamento (`<MeetingForm />`) e
 * lista sessões cronológicas com distância Haversine e links `.ICS`/Google Calendar.
 */

import { requireCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { calculateHaversineDistanceKm } from "@/lib/geolocation";
import { buildGoogleCalendarTemplateLink } from "@/lib/google-calendar";
import MeetingForm, {
  type SchedulableExchangeOption,
} from "@/components/calendar/MeetingForm";
import MeetingCard, {
  type MeetingCardItem,
} from "@/components/calendar/MeetingCard";
import InfoPopover from "@/components/ui/InfoPopover";
import { Calendar as CalendarIcon } from "lucide-react";

export const metadata = {
  title: "Agenda Acadêmica de Encontros",
};

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ exchangeId?: string }>;
}) {
  // Permite pré-selecionar a troca quando vindo do link em /exchanges (Receita 16)
  const { exchangeId: preselectedExchangeId } = await searchParams;
  const user = await requireCurrentUser();

  // Busca trocas aptas a receber novos agendamentos de sessão
  const activeExchanges = await prisma.exchange.findMany({
    where: {
      OR: [{ requesterId: user.id }, { receiverId: user.id }],
      status: {
        in: ["CONFIRMADA", "EM_ANDAMENTO"],
      },
    },
    include: {
      requester: {
        select: {
          id: true,
          name: true,
          email: true,
          city: true,
          latitude: true,
          longitude: true,
        },
      },
      receiver: {
        select: {
          id: true,
          name: true,
          email: true,
          city: true,
          latitude: true,
          longitude: true,
        },
      },
      offeredSkill: { select: { name: true } },
      requestedSkill: { select: { name: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const schedulableOptions: SchedulableExchangeOption[] = activeExchanges.map(
    (ex) => {
      const isRequester = ex.requesterId === user.id;
      const partner = isRequester ? ex.receiver : ex.requester;
      return {
        id: ex.id,
        partnerName: partner.name,
        partnerCity: partner.city,
        partnerLat: partner.latitude,
        partnerLng: partner.longitude,
        offeredSkillName: ex.offeredSkill.name,
        requestedSkillName: ex.requestedSkill.name,
      };
    }
  );

  const meetings = await prisma.meeting.findMany({
    where: {
      exchange: {
        OR: [{ requesterId: user.id }, { receiverId: user.id }],
      },
    },
    include: {
      exchange: {
        include: {
          requester: {
            select: {
              id: true,
              name: true,
              email: true,
              institutionOrArea: true,
              city: true,
              latitude: true,
              longitude: true,
            },
          },
          receiver: {
            select: {
              id: true,
              name: true,
              email: true,
              institutionOrArea: true,
              city: true,
              latitude: true,
              longitude: true,
            },
          },
          offeredSkill: { select: { name: true } },
          requestedSkill: { select: { name: true } },
        },
      },
    },
    orderBy: { scheduledAt: "asc" },
  });

  const meetingItems: MeetingCardItem[] = meetings.map((m) => {
    const { exchange } = m;
    const isRequester = exchange.requesterId === user.id;
    const partner = isRequester ? exchange.receiver : exchange.requester;

    const distanceBetweenParticipantsKm = calculateHaversineDistanceKm(
      exchange.requester.latitude,
      exchange.requester.longitude,
      exchange.receiver.latitude,
      exchange.receiver.longitude
    );

    const googleCalendarLink =
      m.googleCalendarLink ||
      buildGoogleCalendarTemplateLink({
        title: `Mentoria SkillSwap: ${exchange.offeredSkill.name} ↔ ${exchange.requestedSkill.name}`,
        description: `Intercâmbio acadêmico entre ${exchange.requester.name} e ${exchange.receiver.name}.`,
        startTime: m.scheduledAt,
        durationMinutes: m.durationMinutes,
        location:
          m.mode === "ONLINE"
            ? m.meetingUrl || "Sala Virtual Online"
            : m.locationName || "Campus Universitário",
        attendeeEmails: [exchange.requester.email, exchange.receiver.email],
      });

    return {
      id: m.id,
      exchangeId: m.exchangeId,
      scheduledAt: m.scheduledAt.toISOString(),
      durationMinutes: m.durationMinutes,
      mode: m.mode,
      locationName: m.locationName,
      meetingUrl: m.meetingUrl,
      latitude: m.latitude,
      longitude: m.longitude,
      googleCalendarLink,
      partner: {
        id: partner.id,
        name: partner.name,
        institutionOrArea: partner.institutionOrArea,
        city: partner.city,
      },
      offeredSkillName: exchange.offeredSkill.name,
      requestedSkillName: exchange.requestedSkill.name,
      distanceBetweenParticipantsKm,
    };
  });

  return (
    <div className="space-y-7">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
          Agenda Acadêmica
        </h1>
        <InfoPopover
          label="Sobre exportação e integração de agenda"
          title="Integração Híbrida"
          align="left"
          compact
        >
          Os agendamentos geram links diretos para o Google Calendar,
          sincronizam via OAuth2 quando configurado e oferecem download em
          formato universal <code>.ics</code> (RFC 5545).
        </InfoPopover>
      </div>

      {/* Formulário de Agendamento de Sessão */}
      <MeetingForm
        exchanges={schedulableOptions}
        defaultExchangeId={preselectedExchangeId}
        currentUserLat={user.latitude}
        currentUserLng={user.longitude}
      />

      {/* Lista Cronológica de Encontros Agendados */}
      <section aria-labelledby="scheduled-meetings-heading" className="space-y-4">
        <div className="flex items-center justify-between border-b border-edge pb-3">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-2xl bg-brand-soft border border-brand-border text-brand-ink flex items-center justify-center"
            >
              <CalendarIcon className="w-4 h-4" />
            </div>
            <h2
              id="scheduled-meetings-heading"
              className="text-base sm:text-lg font-display font-bold text-ink"
            >
              Sessões Agendadas
            </h2>
          </div>

          <span className="badge-learn tabular-nums">{meetingItems.length}</span>
        </div>

        {meetingItems.length === 0 ? (
          <div className="academic-card rounded-3xl p-10 text-center space-y-1.5 border-dashed border-edge-strong/50">
            <p className="text-sm font-semibold text-ink">
              Nenhum encontro agendado
            </p>
            <p className="text-xs text-ink-muted">
              Use o formulário acima para agendar sua próxima sessão.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {meetingItems.map((item) => (
              <MeetingCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
