export const PLANS = {
  basico: {
    id: "basico",
    nombre: "Básico",
    credits: 10,
    precio: "14.90",
    amount: 1490, // centavos PEN
    descripcion: "Ideal para probar la plataforma.",
    popular: false,
  },
  popular: {
    id: "popular",
    nombre: "Popular",
    credits: 30,
    precio: "34.90",
    amount: 3490,
    descripcion: "Para una búsqueda activa a varias ofertas.",
    popular: true,
  },
  pro: {
    id: "pro",
    nombre: "Pro",
    credits: 80,
    precio: "74.90",
    amount: 7490,
    descripcion: "Para profesionales que aplican a múltiples puestos.",
    popular: false,
  },
} as const

export type PlanId = keyof typeof PLANS

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && Object.hasOwn(PLANS, value)
}

export const plansList = Object.values(PLANS)

export type Plan = (typeof PLANS)[PlanId]

export function pricePerCredit(plan: Plan) {
  return (plan.amount / 100 / plan.credits).toFixed(2)
}

export const PLAN_BENEFITS = [
  "Puntaje por requisitos 0–100",
  "Fortalezas, brechas y sugerencias",
  "CV adaptado y PDF formato Harvard",
  "Preguntas de entrevista (match ≥ 70)",
  "Historial y CVs guardados",
  "Créditos sin vencimiento",
] as const
