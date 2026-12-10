/**
 * ============================================================================
 * PÁGINA DE CATÁLOGO E DESCOBERTA (Rota: /discover)
 * Referência Pedagógica: Receitas 16 (await searchParams) e 17 (<Form>)
 * ============================================================================
 * Server Component que lê os filtros da URL (`?q=`, `?category=`, `?type=`),
 * consulta estudantes e disciplinas no PostgreSQL, calcula distância Haversine
 * e renderiza `<DiscoverFilters />` junto à grade de `<MentorCard />`.
 */

import Link from "next/link";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { calculateHaversineDistanceKm } from "@/lib/geolocation";
import DiscoverFilters from "@/components/matches/DiscoverFilters";
import MentorCard from "@/components/matches/MentorCard";
import InfoPopover from "@/components/ui/InfoPopover";
import { Compass, RotateCcw } from "lucide-react";

export const metadata = {
  title: "Explorar Catálogo de Mentores e Disciplinas",
};

/**
 * Página de Descoberta (/discover) com busca e filtragem no servidor via searchParams
 * (implementando os padrões das Receitas 16 e 17).
 */
export default async function DiscoverPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    type?: string;
  }>;
}) {
  const { q = "", category = "", type = "" } = await searchParams;
  const trimmedQ = q.trim();
  const trimmedCategory = category.trim();
  const validType = type === "TEACH" || type === "LEARN" ? type : "";

  const currentUser = await getCurrentUser();

  let myTeachSkills: Array<{ id: string; name: string }> = [];
  if (currentUser) {
    const userSkills = await prisma.userSkill.findMany({
      where: { userId: currentUser.id, type: "TEACH" },
      include: { skill: { select: { id: true, name: true } } },
    });
    myTeachSkills = userSkills.map((us) => ({
      id: us.skill.id,
      name: us.skill.name,
    }));
  }

  const allSkills = await prisma.skill.findMany({
    select: { category: true },
    orderBy: { category: "asc" },
  });
  const categories = Array.from(new Set(allSkills.map((s) => s.category)));

  const users = await prisma.user.findMany({
    where: {
      AND: [
        trimmedQ
          ? {
              OR: [
                { name: { contains: trimmedQ, mode: "insensitive" } },
                {
                  institutionOrArea: {
                    contains: trimmedQ,
                    mode: "insensitive",
                  },
                },
                { city: { contains: trimmedQ, mode: "insensitive" } },
                { bio: { contains: trimmedQ, mode: "insensitive" } },
                {
                  skills: {
                    some: {
                      ...(validType ? { type: validType } : {}),
                      skill: {
                        name: { contains: trimmedQ, mode: "insensitive" },
                      },
                    },
                  },
                },
              ],
            }
          : {},
        trimmedCategory || validType
          ? {
              skills: {
                some: {
                  ...(validType ? { type: validType } : {}),
                  ...(trimmedCategory
                    ? {
                        skill: {
                          category: {
                            equals: trimmedCategory,
                            mode: "insensitive",
                          },
                        },
                      }
                    : {}),
                },
              },
            }
          : {},
      ],
    },
    include: {
      skills: {
        include: { skill: true },
        orderBy: { createdAt: "asc" },
      },
      reviewsReceived: {
        select: { rating: true },
      },
      sentExchanges: {
        where: { status: { in: ["CONCLUIDA", "AVALIADA"] } },
        select: { id: true },
      },
      receivedExchanges: {
        where: { status: { in: ["CONCLUIDA", "AVALIADA"] } },
        select: { id: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
            Explorar Catálogo
          </h1>
          <InfoPopover
            label="Como usar o catálogo"
            title="Busca e Filtros"
            align="left"
            compact
          >
            Pesquise por disciplina, mentor, instituição ou cidade, ou filtre
            por área acadêmica e papel (Ensina / Aprende).
          </InfoPopover>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="badge-neutral tabular-nums"
        >
          {users.length}{" "}
          {users.length === 1 ? "perfil encontrado" : "perfis encontrados"}
          {trimmedCategory ? ` • ${trimmedCategory}` : ""}
        </div>
      </div>

      {/* Formulário de Pesquisa GET via next/form (Receita 17) */}
      <DiscoverFilters
        currentQuery={trimmedQ}
        currentCategory={trimmedCategory}
        currentType={validType}
        categories={categories}
      />

      {/* Grade de Fichas de Mentoria */}
      {users.length === 0 ? (
        <div className="academic-card rounded-3xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-mist border border-edge text-ink-secondary flex items-center justify-center mx-auto">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-lg font-display font-bold text-ink">
              Nenhum resultado para os filtros aplicados
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary">
              Remova algum filtro ou busque por outro termo.
            </p>
          </div>
          <Link href="/discover" className="btn-secondary text-xs">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Limpar Filtros
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {users.map((u) => {
            const teachSkills = u.skills
              .filter((us) => us.type === "TEACH")
              .map((us) => ({
                skillId: us.skillId,
                name: us.skill.name,
                category: us.skill.category,
                level: us.level,
                notes: us.notes,
              }));

            const learnSkills = u.skills
              .filter((us) => us.type === "LEARN")
              .map((us) => ({
                skillId: us.skillId,
                name: us.skill.name,
                category: us.skill.category,
                level: us.level,
                notes: us.notes,
              }));

            const reviewsCount = u.reviewsReceived.length;
            const averageRating =
              reviewsCount > 0
                ? Number(
                    (
                      u.reviewsReceived.reduce((acc, r) => acc + r.rating, 0) /
                      reviewsCount
                    ).toFixed(1)
                  )
                : null;

            const distanceKm = currentUser
              ? calculateHaversineDistanceKm(
                  currentUser.latitude,
                  currentUser.longitude,
                  u.latitude,
                  u.longitude
                )
              : null;

            return (
              <MentorCard
                key={u.id}
                userId={u.id}
                name={u.name}
                institutionOrArea={u.institutionOrArea}
                city={u.city}
                bio={u.bio}
                teachSkills={teachSkills}
                learnSkills={learnSkills}
                averageRating={averageRating}
                reviewsCount={reviewsCount}
                completedExchangesCount={
                  u.sentExchanges.length + u.receivedExchanges.length
                }
                distanceKm={distanceKm}
                isAuthenticated={Boolean(currentUser)}
                isCurrentUser={currentUser?.id === u.id}
                myTeachSkills={myTeachSkills}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
