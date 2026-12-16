export type RequirementType = "obligatorio" | "deseable"
export type RequirementStatus =
  "cumple" | "parcial" | "sin_evidencia" | "no_cumple"

export const REQUIREMENT_WEIGHT = { obligatorio: 3, deseable: 1 } as const
export const STATUS_CREDIT = {
  cumple: 1,
  parcial: 0.5,
  sin_evidencia: 0,
  no_cumple: 0,
} as const

export const INTERVIEW_THRESHOLD = 70

// El puntaje sale de la tabla de requisitos, no de la "impresión" del modelo
export function scoreRequirements(
  requirements: { type: RequirementType; status: RequirementStatus }[]
) {
  let earned = 0
  let total = 0
  for (const r of requirements) {
    earned += REQUIREMENT_WEIGHT[r.type] * STATUS_CREDIT[r.status]
    total += REQUIREMENT_WEIGHT[r.type]
  }
  return Math.round((earned / total) * 100)
}

export type ScoreLevel = "excellent" | "moderate" | "low"

export function scoreLevel(score: number): ScoreLevel {
  if (score >= INTERVIEW_THRESHOLD) return "excellent"
  if (score >= 50) return "moderate"
  return "low"
}

export const LEVEL_META: Record<ScoreLevel, { label: string; color: string }> =
  {
    excellent: { label: "Excelente", color: "var(--success)" },
    moderate: { label: "Moderado", color: "var(--warning)" },
    low: { label: "Bajo", color: "var(--danger)" },
  }
