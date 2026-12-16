import { randomUUID } from "crypto"
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/db"
import { analyses } from "@/db/schema"
import { analyzeCv } from "@/lib/ai"
import { refundCredit, reserveCredit } from "@/lib/credits"
import { CV_MAX_BYTES, CV_MAX_MB, isSupportedCv, JD_MAX } from "@/lib/limits"
import { parseCv } from "@/lib/parse-cv"

export async function POST(req: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) {
    return NextResponse.json(
      { error: "Debes iniciar sesión para analizar tu CV" },
      { status: 401 }
    )
  }

  // Margen para los otros campos del formulario; corta subidas enormes antes de leerlas
  const contentLength = Number(req.headers.get("content-length") ?? 0)
  if (contentLength > CV_MAX_BYTES + 64 * 1024) {
    return tooLarge()
  }

  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 })
  }
  const file = formData.get("cv")
  const jobDescription = formData.get("jobDescription")

  if (
    !(file instanceof File) ||
    file.size === 0 ||
    typeof jobDescription !== "string" ||
    !jobDescription.trim()
  ) {
    return NextResponse.json(
      { error: "Faltan datos: CV y descripción del trabajo son requeridos" },
      { status: 400 }
    )
  }

  if (file.size > CV_MAX_BYTES) {
    return tooLarge()
  }

  if (!isSupportedCv(file)) {
    return NextResponse.json(
      { error: "Formato no soportado. Sube un PDF o archivo Word (.docx)" },
      { status: 415 }
    )
  }

  if (jobDescription.length > JD_MAX) {
    return NextResponse.json(
      {
        error: `La descripción del puesto supera los ${JD_MAX} caracteres. Recórtala e inténtalo de nuevo.`,
      },
      { status: 400 }
    )
  }

  if (!(await reserveCredit(userId))) {
    return NextResponse.json(
      { error: "No tienes créditos disponibles", code: "NO_CREDITS" },
      { status: 402 }
    )
  }

  let cvText: string
  try {
    cvText = await parseCv(file)
  } catch (err) {
    await refundCredit(userId)
    const message =
      err instanceof Error ? err.message : "Error al procesar el archivo"
    return NextResponse.json({ error: message }, { status: 422 })
  }

  if (!cvText.trim()) {
    await refundCredit(userId)
    return NextResponse.json(
      {
        error:
          "No se pudo extraer texto del CV. Verifica que el archivo no esté vacío.",
      },
      { status: 422 }
    )
  }

  let result
  try {
    result = await analyzeCv(cvText, jobDescription)
  } catch (err) {
    await refundCredit(userId)
    console.error("[analyze] IA no disponible:", err)
    return NextResponse.json(
      {
        error:
          "El servicio de análisis con IA no está disponible en este momento. Vuelve a intentarlo en unos minutos.",
        code: "AI_UNAVAILABLE",
      },
      { status: 503 }
    )
  }

  const id = randomUUID()

  await db.insert(analyses).values({
    id,
    userId,
    cvText,
    jobDescription,
    matchScore: result.matchScore,
    strengths: JSON.stringify(result.strengths),
    gaps: JSON.stringify(result.gaps),
    cvSuggestions: JSON.stringify(result.cvSuggestions),
    interviewQuestions: result.interviewQuestions
      ? JSON.stringify(result.interviewQuestions)
      : null,
  })

  return NextResponse.json({ id })
}

function tooLarge() {
  return NextResponse.json(
    { error: `El archivo supera ${CV_MAX_MB} MB` },
    { status: 413 }
  )
}
