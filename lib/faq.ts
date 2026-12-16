import { INTERVIEW_THRESHOLD } from "@/lib/score"

export const SUPPORT_EMAIL = "soporte@cvmatch.app"

export const FAQS = [
  {
    q: "¿Qué formatos de CV acepta?",
    a: "PDF y Word (.docx). El archivo se procesa en el servidor y solo guardamos el texto extraído, nunca el archivo original.",
  },
  {
    q: "¿Cómo funcionan los créditos?",
    a: "Cada análisis consume 1 crédito y cada CV adaptado consume 1 crédito. Al crear tu cuenta recibes 5 créditos gratis. Los paquetes son de pago único y los créditos no vencen.",
  },
  {
    q: "¿Cómo se calcula el puntaje?",
    a: "La IA separa la oferta en requisitos obligatorios (pesan ×3) y deseables (pesan ×1) y evalúa cada uno contra lo que está escrito en tu CV: cumple, parcial o sin evidencia. El puntaje sale de esa tabla.",
  },
  {
    q: "¿El CV adaptado inventa cosas?",
    a: "No. Reescribe tus bullets con los términos de la oferta usando solo hechos de tu CV. Si un término no estaba en tu CV original, te lo señala para que decidas si lo mantienes.",
  },
  {
    q: "¿Por qué a veces no aparecen preguntas de entrevista?",
    a: `Se generan solo cuando tu match es ${INTERVIEW_THRESHOLD} o más. Si es menor, el análisis prioriza tus brechas y cómo cerrarlas.`,
  },
  {
    q: "¿Usan mis datos para entrenar modelos?",
    a: "No. Tu información queda asociada a tu cuenta y no se comparte con terceros.",
  },
  {
    q: "¿Qué pasa si el análisis falla?",
    a: "Si la IA falla, el crédito se devuelve automáticamente a tu cuenta.",
  },
]
