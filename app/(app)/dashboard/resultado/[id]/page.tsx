import { and, eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import Link from "next/link"
import {
  ArrowRight,
  CircleCheck,
  CircleSlash,
  FileEdit,
  MessageSquare,
} from "lucide-react"
import { db } from "@/db"
import { analyses, tailoredCvs } from "@/db/schema"
import { getCurrentUser } from "@/lib/current-user"
import { formatDate, jobSnippet } from "@/lib/format"
import { scoreLevel, type ScoreLevel } from "@/lib/score"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScoreRing } from "@/components/ui/score-ring"
import TailorCvCard from "@/components/cv/tailor-cv-card"

const LEVEL_COPY: Record<ScoreLevel, { title: string; message: string }> = {
  excellent: {
    title: "Buen match para postular",
    message:
      "Cumples lo principal de la oferta. Cierra las brechas que quedan y postula con un CV adaptado.",
  },
  moderate: {
    title: "Match moderado",
    message:
      "Te faltan algunos requisitos clave. Trabaja primero las brechas de obligatorios antes de postular.",
  },
  low: {
    title: "Match bajo",
    message:
      "Te faltan varios requisitos obligatorios. Evalúa si vale la pena postular o qué brechas cerrar primero.",
  },
}

function parseField(value: string): string[] {
  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed : [value]
  } catch {
    return [value]
  }
}

export const metadata = { title: "Resultado — CVMatch" }

export default async function ResultadoPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await getCurrentUser()
  const [analysis, tailored] = await Promise.all([
    // Solo el dueño puede ver su análisis
    db.query.analyses.findFirst({
      where: and(eq(analyses.id, id), eq(analyses.userId, user.id)),
    }),
    db.query.tailoredCvs.findFirst({
      where: and(
        eq(tailoredCvs.analysisId, id),
        eq(tailoredCvs.userId, user.id)
      ),
      columns: { analysisId: true },
    }),
  ])
  if (!analysis) notFound()

  const score = analysis.matchScore
  const level = scoreLevel(score)
  const copy = LEVEL_COPY[level]
  const strengths = parseField(analysis.strengths)
  const gaps = parseField(analysis.gaps)
  const cvSuggestions = parseField(analysis.cvSuggestions)
  const interviewQuestions: string[] | null = analysis.interviewQuestions
    ? parseField(analysis.interviewQuestions)
    : null

  const jobSummary = jobSnippet(analysis.jobDescription, 220)

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        back={{ href: "/dashboard/historial", label: "Historial" }}
        title="Resultado del análisis"
        description={`Analizado el ${formatDate(analysis.createdAt)}`}
      />

      <section className="panel-wash grid grid-cols-1 gap-6 rounded-[1.75rem] border border-border p-6 shadow-[var(--shadow-sm)] sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-8">
        <div className="flex justify-center sm:items-start">
          <ScoreRing score={score} size={168} strokeWidth={7} />
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-stat">
              {copy.title}
            </h2>
            <p className="mt-2 max-w-prose text-body leading-relaxed text-muted-foreground">
              {copy.message}
            </p>
          </div>

          {jobSummary && (
            <div className="rounded-2xl border border-border bg-card/80 px-4 py-3">
              <p className="text-caption font-medium text-muted-foreground">
                Oferta analizada
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/85">
                {jobSummary}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button asChild size="cta" variant="outline">
              <Link href="/dashboard/analizar">
                Analizar otra oferta
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <TailorCvCard
        analysisId={analysis.id}
        hasTailored={Boolean(tailored)}
        credits={user.credits}
      />

      <Tabs defaultValue="fortalezas">
        <TabsList
          variant="pill"
          className="max-w-full [scrollbar-width:none] justify-start overflow-x-auto max-sm:[&_svg]:hidden"
        >
          <TabsTrigger value="fortalezas" className="gap-1.5">
            <CircleCheck className="size-3.5" />
            Fortalezas
            <CountBadge n={strengths.length} />
          </TabsTrigger>
          <TabsTrigger value="brechas" className="gap-1.5">
            <CircleSlash className="size-3.5" />
            Brechas
            <CountBadge n={gaps.length} />
          </TabsTrigger>
          <TabsTrigger value="cv" className="gap-1.5">
            <FileEdit className="size-3.5" />
            Mejoras
            <CountBadge n={cvSuggestions.length} />
          </TabsTrigger>
          {interviewQuestions && (
            <TabsTrigger value="entrevista" className="gap-1.5">
              <MessageSquare className="size-3.5" />
              Entrevista
              <CountBadge n={interviewQuestions.length} />
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="fortalezas">
          <SectionHeading
            title="Tus fortalezas para este puesto"
            help="Coincidencias claras entre tu perfil y los requisitos. Refuérzalas en la entrevista."
          />
          <ResultList items={strengths} tone="success" />
        </TabsContent>

        <TabsContent value="brechas">
          <SectionHeading
            title="Lo que te falta"
            help="Skills o experiencia que el puesto pide y no aparecen en tu CV. Prioriza las primeras."
          />
          <ResultList items={gaps} tone="warning" numbered />
        </TabsContent>

        <TabsContent value="cv">
          <SectionHeading
            title="Cómo adaptar tu CV"
            help="Cambios concretos que harán tu CV más relevante para este puesto específico."
          />
          <ResultList items={cvSuggestions} tone="muted" numbered />
        </TabsContent>

        {interviewQuestions && (
          <TabsContent value="entrevista">
            <SectionHeading
              title="Preguntas probables en entrevista"
              help="Practica respuestas usando el método STAR — Situación, Tarea, Acción, Resultado."
            />
            <StarGuide />
            <Accordion type="single" collapsible className="mt-6">
              {interviewQuestions.map((q, i) => (
                <AccordionItem key={i} value={`q-${i}`}>
                  <AccordionTrigger>
                    <span className="flex items-start gap-3">
                      <span className="mt-px text-caption font-medium text-muted-foreground tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-body font-medium text-foreground">
                        {q.replace(/^\d+[.\-)]\s*/, "")}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="pl-8 text-sm leading-relaxed text-muted-foreground">
                      Estructura tu respuesta con un ejemplo concreto de tu
                      experiencia siguiendo el método STAR. Cuantifica el
                      impacto cuando sea posible (porcentaje, tiempo, dinero).
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}

function CountBadge({ n }: { n: number }) {
  return (
    <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground/[0.06] px-1.5 text-xs font-medium text-muted-foreground tabular-nums">
      {n}
    </span>
  )
}

function SectionHeading({ title, help }: { title: string; help: string }) {
  return (
    <div className="mt-6 flex flex-col gap-1.5">
      <h2 className="font-display text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
        {help}
      </p>
    </div>
  )
}

const TONE_DOT = {
  success: "bg-[var(--success)]",
  warning: "bg-[var(--warning)]",
  muted: "bg-muted-foreground/50",
} as const

function ResultList({
  items,
  tone,
  numbered = false,
}: {
  items: string[]
  tone: keyof typeof TONE_DOT
  numbered?: boolean
}) {
  if (items.length === 0) {
    return (
      <p className="mt-6 text-sm text-muted-foreground">
        Sin elementos para esta sección.
      </p>
    )
  }
  return (
    <ul className="stagger mt-5 overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-sm)]">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-4 border-t border-border px-5 py-4 first:border-t-0 sm:px-6"
        >
          {numbered ? (
            <span className="mt-px w-5 shrink-0 text-caption font-medium text-muted-foreground tabular-nums">
              {i + 1}.
            </span>
          ) : (
            <span
              aria-hidden
              className={`mt-2 size-2 shrink-0 rounded-full ${TONE_DOT[tone]}`}
            />
          )}
          <p className="text-body leading-relaxed text-foreground/90">{item}</p>
        </li>
      ))}
    </ul>
  )
}

function StarGuide() {
  const items = [
    { letter: "S", label: "Situación", desc: "El contexto en el que ocurrió." },
    { letter: "T", label: "Tarea", desc: "Tu responsabilidad específica." },
    { letter: "A", label: "Acción", desc: "Qué hiciste tú, no el equipo." },
    {
      letter: "R",
      label: "Resultado",
      desc: "Impacto medible cuando sea posible.",
    },
  ]
  return (
    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ letter, label, desc }) => (
        <div
          key={letter}
          className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-4"
        >
          <span className="font-display text-2xl leading-none font-semibold text-[var(--brand-deep)]">
            {letter}
          </span>
          <span className="mt-1.5 text-sm font-medium">{label}</span>
          <span className="text-caption leading-relaxed text-muted-foreground">
            {desc}
          </span>
        </div>
      ))}
    </div>
  )
}
