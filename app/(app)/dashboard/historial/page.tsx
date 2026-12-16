import { desc, eq, sql } from "drizzle-orm"
import Link from "next/link"
import { ArrowRight, FileSearch } from "lucide-react"
import { db } from "@/db"
import { analyses } from "@/db/schema"
import { EmptyState } from "@/components/dashboard/empty-state"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatGrid, type Stat } from "@/components/dashboard/stat-grid"
import { Button } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { getCurrentUser } from "@/lib/current-user"
import { INTERVIEW_THRESHOLD } from "@/lib/score"
import { AnalisisRow } from "./analisis-card"

const PER_PAGE = 10

export const metadata = { title: "Historial — CVMatch" }

export default async function HistorialPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const dbUser = await getCurrentUser()

  // Stats sobre TODOS los análisis (agregado), no solo la página actual.
  const [agg] = await db
    .select({
      total: sql<number>`count(*)::int`,
      sumScore: sql<number>`coalesce(sum(${analyses.matchScore}), 0)::int`,
      excellentCount: sql<number>`(count(*) filter (where ${analyses.matchScore} >= ${INTERVIEW_THRESHOLD}))::int`,
    })
    .from(analyses)
    .where(eq(analyses.userId, dbUser.id))

  const total = agg.total
  const avgScore = total > 0 ? Math.round(agg.sumScore / total) : 0
  const excellentCount = agg.excellentCount

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE))
  const { page: pageParam } = await searchParams
  const page = Math.min(Math.max(1, Number(pageParam) || 1), totalPages)

  const userAnalyses = await db
    .select({
      id: analyses.id,
      matchScore: analyses.matchScore,
      jobSummary: sql<string>`left(${analyses.jobDescription}, 160)`,
      createdAt: analyses.createdAt,
    })
    .from(analyses)
    .where(eq(analyses.userId, dbUser.id))
    .orderBy(desc(analyses.createdAt))
    .limit(PER_PAGE)
    .offset((page - 1) * PER_PAGE)

  const stats: Stat[] = [
    { label: "Análisis", value: String(total) },
    {
      label: "Puntaje promedio",
      value: total > 0 ? String(avgScore) : "—",
      suffix: total > 0 ? "/100" : undefined,
    },
    {
      label: `Listos para entrevista (≥ ${INTERVIEW_THRESHOLD})`,
      value: total > 0 ? String(excellentCount) : "—",
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Historial"
        description="Tus análisis, del más reciente al más antiguo."
      />

      {total === 0 ? (
        <EmptyState
          icon={FileSearch}
          title="Aún no tienes análisis"
          description="Cada oferta que analices aparecerá aquí con su puntaje, para que compares dónde postular primero."
          action={
            <Button asChild size="cta">
              <Link href="/dashboard/analizar">
                Analizar mi CV
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          }
        />
      ) : (
        <>
          <StatGrid stats={stats} />
          <section aria-label="Análisis" className="flex flex-col gap-5">
            <ul className="stagger overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-sm)]">
              {userAnalyses.map((analysis) => (
                <AnalisisRow key={analysis.id} analysis={analysis} />
              ))}
            </ul>
            {totalPages > 1 && (
              <HistorialPagination page={page} totalPages={totalPages} />
            )}
          </section>
        </>
      )}
    </div>
  )
}

function HistorialPagination({
  page,
  totalPages,
}: {
  page: number
  totalPages: number
}) {
  const href = (p: number) => `?page=${p}`
  const items = getPageItems(page, totalPages)
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            text="Anterior"
            href={page > 1 ? href(page - 1) : undefined}
            aria-disabled={page <= 1}
            className={page <= 1 ? "pointer-events-none opacity-50" : undefined}
          />
        </PaginationItem>
        {items.map((it, i) =>
          it === "ellipsis" ? (
            <PaginationItem key={`e-${i}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={it}>
              <PaginationLink href={href(it)} isActive={it === page}>
                {it}
              </PaginationLink>
            </PaginationItem>
          )
        )}
        <PaginationItem>
          <PaginationNext
            text="Siguiente"
            href={page < totalPages ? href(page + 1) : undefined}
            aria-disabled={page >= totalPages}
            className={
              page >= totalPages ? "pointer-events-none opacity-50" : undefined
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function getPageItems(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const items: (number | "ellipsis")[] = [1]
  const left = Math.max(2, current - 1)
  const right = Math.min(total - 1, current + 1)
  if (left > 2) items.push("ellipsis")
  for (let i = left; i <= right; i++) items.push(i)
  if (right < total - 1) items.push("ellipsis")
  items.push(total)
  return items
}
