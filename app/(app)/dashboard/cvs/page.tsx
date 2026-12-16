import { desc, eq } from "drizzle-orm"
import Link from "next/link"
import { ArrowRight, Download, FileText, PencilLine } from "lucide-react"
import { db } from "@/db"
import { analyses, tailoredCvs } from "@/db/schema"
import { EmptyState } from "@/components/dashboard/empty-state"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { getCurrentUser } from "@/lib/current-user"
import { formatDate, jobSnippet } from "@/lib/format"
import { pendingPlaceholders, parseTailoredCv } from "@/lib/cv-types"

export const metadata = { title: "Mis CVs — CVMatch" }

export default async function MisCvsPage() {
  const user = await getCurrentUser()

  const rows = await db
    .select({
      analysisId: tailoredCvs.analysisId,
      data: tailoredCvs.data,
      updatedAt: tailoredCvs.updatedAt,
      matchScore: analyses.matchScore,
      jobDescription: analyses.jobDescription,
    })
    .from(tailoredCvs)
    .innerJoin(analyses, eq(analyses.id, tailoredCvs.analysisId))
    .where(eq(tailoredCvs.userId, user.id))
    .orderBy(desc(tailoredCvs.updatedAt))

  const cvs = rows.map((row) => {
    const cv = parseTailoredCv(row.data)
    return {
      id: row.analysisId,
      role: cv.target?.role || jobSnippet(row.jobDescription, 90),
      company: cv.target?.company ?? "",
      pending: pendingPlaceholders(cv),
      matchScore: row.matchScore,
      updatedAt: row.updatedAt,
    }
  })

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Mis CVs"
        description="Cada CV adaptado a una oferta. Edítalo o descárgalo en PDF cuando quieras, sin gastar créditos."
      />

      {cvs.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Aún no adaptaste ningún CV"
          description="Analiza tu CV contra una oferta y, en el resultado, pulsa “Adaptar CV”. Aparecerá aquí listo para editar y descargar."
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
        <ul className="stagger overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-sm)]">
          {cvs.map((cv) => (
            <li
              key={cv.id}
              className="flex flex-col gap-3 border-t border-border px-4 py-4 first:border-t-0 sm:flex-row sm:items-center sm:gap-4 sm:px-6"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-wash)] text-[var(--brand-deep)]">
                  <FileText
                    className="size-[18px]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-body font-medium">{cv.role}</p>
                  <p className="mt-0.5 truncate text-caption text-muted-foreground tabular-nums">
                    {cv.company && `${cv.company} · `}Match {cv.matchScore} ·
                    Actualizado {formatDate(cv.updatedAt)}
                  </p>
                  {cv.pending > 0 && (
                    <p className="mt-1.5 inline-flex rounded-full bg-[oklch(0.960_0.050_85)] px-2.5 py-0.5 text-xs font-medium text-[oklch(0.420_0.090_65)]">
                      {cv.pending}{" "}
                      {cv.pending === 1 ? "dato pendiente" : "datos pendientes"}{" "}
                      antes de descargar
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 gap-2 pl-[3.375rem] sm:pl-0">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="h-9 gap-1.5 rounded-full px-4"
                >
                  <Link href={`/dashboard/resultado/${cv.id}/cv`}>
                    <PencilLine className="size-3.5" aria-hidden />
                    Editar
                  </Link>
                </Button>
                {cv.pending === 0 && (
                  <Button
                    asChild
                    size="sm"
                    className="h-9 gap-1.5 rounded-full px-4"
                  >
                    <a href={`/api/cv/${cv.id}`} download>
                      <Download className="size-3.5" aria-hidden />
                      PDF
                    </a>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
