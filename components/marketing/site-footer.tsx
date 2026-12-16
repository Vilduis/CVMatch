import Link from "next/link"
import LogoMark from "@/components/logo-mark"
import { MARKETING_LINKS } from "./links"
import { Container } from "./container"
import { SectionLink } from "./section-link"

const accountLinks = [
  { label: "Crear cuenta", href: "/auth?tab=registro" },
  { label: "Iniciar sesión", href: "/auth?tab=login" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-xs">
            <Link href="/" className="flex w-fit items-center gap-2">
              <LogoMark />
              <span className="font-display text-title font-semibold tracking-tight">
                CVMatch
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Compara tu CV con la oferta requisito por requisito y postula
              sabiendo dónde estás.
            </p>
          </div>

          <FooterColumn title="Producto" links={MARKETING_LINKS} />
          <FooterColumn title="Cuenta" links={accountLinks} />
        </div>

        <div className="flex flex-col gap-1 border-t border-border py-6 text-caption text-muted-foreground sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} CVMatch</span>
          <span>Hecho en Latinoamérica</span>
        </div>
      </Container>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: readonly { label: string; href: string }[]
}) {
  return (
    <nav aria-label={title}>
      <p className="text-caption font-semibold">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map(({ label, href }) => (
          <li key={href}>
            <SectionLink
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </SectionLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
