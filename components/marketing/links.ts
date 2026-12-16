export const MARKETING_LINKS = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Funciones", href: "/#funciones" },
  { label: "Para quién", href: "/#para-quien" },
  { label: "Precios", href: "/#precios" },
  { label: "Preguntas", href: "/#faq" },
] as const

export const SECTION_IDS = MARKETING_LINKS.map((l) => l.href.split("#")[1])
