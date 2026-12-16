export function formatDate(
  d: Date | string,
  opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  }
) {
  return new Intl.DateTimeFormat("es-PE", opts).format(new Date(d))
}

// Omite el año cuando es el actual
export function formatShortDate(d: Date | string) {
  const date = new Date(d)
  const sameYear = date.getFullYear() === new Date().getFullYear()
  return formatDate(date, {
    day: "numeric",
    month: "short",
    ...(sameYear ? {} : { year: "numeric" }),
  })
}

export function truncate(text: string, max: number) {
  const line = text.replace(/\s+/g, " ").trim()
  if (line.length <= max) return line
  return line.slice(0, max).replace(/\s+\S*$/, "") + "…"
}

// Quita encabezados que se copian de portales (p. ej. "Acerca del empleo" de LinkedIn) y emojis
const JOB_BOILERPLATE =
  /^(acerca del empleo|about the job|descripci[oó]n del (empleo|puesto)|sobre el empleo)\s*:?\s*/i

export function jobSnippet(text: string, max: number) {
  const clean = text
    .replace(/\p{Extended_Pictographic}️?/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(JOB_BOILERPLATE, "")
  return truncate(clean, max)
}
