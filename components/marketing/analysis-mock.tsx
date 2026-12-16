import type { CSSProperties } from "react"
import {
  Check,
  CircleDashed,
  MessageSquareText,
  Minus,
  WandSparkles,
} from "lucide-react"
import {
  REQUIREMENT_WEIGHT,
  STATUS_CREDIT,
  type RequirementStatus,
} from "@/lib/score"
import { cn } from "@/lib/utils"
import {
  SAMPLE_REQUIREMENTS,
  SAMPLE_ROLE,
  SAMPLE_SCORE,
  STATUS_LABEL,
} from "./sample-analysis"

const statusStyle: Record<RequirementStatus, string> = {
  cumple: "bg-[var(--brand-wash)] text-[var(--brand-deep)]",
  parcial: "bg-[oklch(0.960_0.050_85)] text-[oklch(0.420_0.090_65)]",
  sin_evidencia: "bg-muted text-muted-foreground",
  no_cumple: "bg-[oklch(0.955_0.030_27)] text-[oklch(0.450_0.150_27)]",
}

const statusIcon = {
  cumple: Check,
  parcial: Minus,
  sin_evidencia: CircleDashed,
  no_cumple: Minus,
} as const

export function StatusChip({ status }: { status: RequirementStatus }) {
  const Icon = statusIcon[status]
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-2xs font-medium",
        statusStyle[status]
      )}
    >
      <Icon className="size-3" strokeWidth={2.5} aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  )
}

export function ScoreBar({ className }: { className?: string }) {
  const total = SAMPLE_REQUIREMENTS.reduce(
    (sum, r) => sum + REQUIREMENT_WEIGHT[r.type],
    0
  )
  return (
    <div className={cn("flex h-2.5 gap-1", className)} aria-hidden>
      {SAMPLE_REQUIREMENTS.map((r, i) => (
        <span
          key={r.requirement}
          className="relative overflow-hidden rounded-full bg-muted"
          style={{ flexGrow: REQUIREMENT_WEIGHT[r.type] / total }}
        >
          <span
            className="seg-fill absolute inset-y-0 left-0 rounded-full bg-[var(--brand-leaf)]"
            style={
              {
                width: `${STATUS_CREDIT[r.status] * 100}%`,
                "--i": i,
              } as CSSProperties
            }
          />
        </span>
      ))}
    </div>
  )
}

export function AnalysisMock() {
  return (
    <figure className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative rounded-[1.75rem] border border-border bg-card p-5 shadow-[var(--shadow-lg)] sm:p-7">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            Análisis de match
            <span className="rounded-full border border-dashed border-border px-2 py-px text-2xs">
              Ejemplo
            </span>
          </p>
          <p className="mt-1 truncate text-body font-semibold tracking-tight">
            {SAMPLE_ROLE}
          </p>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <p className="font-display leading-none font-semibold tracking-[-0.04em]">
            <span className="sr-only">Puntaje {SAMPLE_SCORE} de 100</span>
            <span
              aria-hidden
              className="score-count text-7xl text-foreground tabular-nums sm:text-score"
              style={{ "--score": SAMPLE_SCORE } as CSSProperties}
            />
            <span aria-hidden className="ml-1 text-xl text-muted-foreground">
              /100
            </span>
          </p>
          <p className="mb-2 max-w-[11rem] text-right text-xs leading-snug text-muted-foreground">
            Obligatorios pesan ×3 y deseables ×1
          </p>
        </div>

        <ScoreBar className="mt-4" />

        <ul className="mt-6 divide-y divide-border/70 border-t border-border/70">
          {SAMPLE_REQUIREMENTS.map((r, i) => (
            <li
              key={r.requirement}
              className="req-row flex items-center justify-between gap-3 py-2.5"
              style={{ "--i": i } as CSSProperties}
            >
              <div className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:gap-2.5">
                <span
                  className={cn(
                    "shrink-0 text-2xs font-medium tracking-wide uppercase sm:w-[4.75rem]",
                    r.type === "obligatorio"
                      ? "text-foreground/70"
                      : "text-muted-foreground/80"
                  )}
                >
                  {r.type}
                </span>
                <span className="truncate text-sm">{r.requirement}</span>
              </div>
              <StatusChip status={r.status} />
            </li>
          ))}
        </ul>
      </div>

      <div className="float-card absolute -top-16 -right-2 hidden w-[17rem] rotate-[1.5deg] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-md)] sm:block lg:-right-8">
        <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
          <WandSparkles className="size-3.5" aria-hidden />
          Bullet adaptado
        </p>
        <p className="mt-1.5 text-caption leading-snug">
          Reduje el tiempo de carga de la app de pagos en{" "}
          <span className="rounded bg-[var(--brand-wash)] px-1 font-medium text-[var(--brand-deep)]">
            [X%]
          </span>
        </p>
      </div>

      <div className="float-card relative mt-3 flex w-fit items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-[var(--shadow-md)] sm:absolute sm:-bottom-6 sm:-left-10 sm:mt-0">
        <span className="flex size-9 items-center justify-center rounded-xl bg-foreground text-background">
          <MessageSquareText className="size-4" aria-hidden />
        </span>
        <span>
          <span className="block text-caption font-semibold">
            Entrevista desbloqueada
          </span>
          <span className="block text-xs text-muted-foreground">
            Match ≥ 70 · preguntas con guía STAR
          </span>
        </span>
      </div>
    </figure>
  )
}
