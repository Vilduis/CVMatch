import {
  scoreRequirements,
  type RequirementStatus,
  type RequirementType,
} from "@/lib/score"

// Datos de ejemplo para las maquetas de la landing (no son de un usuario real)
export const SAMPLE_ROLE = "Frontend Developer Semi Senior · Fintech"

export const SAMPLE_REQUIREMENTS: {
  requirement: string
  type: RequirementType
  status: RequirementStatus
}[] = [
  { requirement: "React + TypeScript", type: "obligatorio", status: "cumple" },
  {
    requirement: "Consumo de APIs REST",
    type: "obligatorio",
    status: "cumple",
  },
  { requirement: "Inglés intermedio", type: "obligatorio", status: "cumple" },
  { requirement: "Testing con Jest", type: "obligatorio", status: "parcial" },
  {
    requirement: "CI/CD con GitHub Actions",
    type: "deseable",
    status: "cumple",
  },
  { requirement: "AWS", type: "deseable", status: "sin_evidencia" },
]

export const SAMPLE_SCORE = scoreRequirements(SAMPLE_REQUIREMENTS)

export const STATUS_LABEL: Record<RequirementStatus, string> = {
  cumple: "Cumple",
  parcial: "Parcial",
  sin_evidencia: "Sin evidencia",
  no_cumple: "No cumple",
}
