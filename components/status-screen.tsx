import type { ReactNode } from "react"
import Link from "next/link"
import LogoMark from "@/components/logo-mark"

// Pantalla completa para 404 y errores fuera del dashboard
export function StatusScreen({
  code,
  title,
  description,
  children,
}: {
  code: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <main className="hero-wash flex min-h-dvh flex-col px-6 py-8">
      <Link href="/" className="flex w-fit items-center gap-2">
        <LogoMark />
        <span className="font-display text-lg font-semibold tracking-tight">
          CVMatch
        </span>
      </Link>
      <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center py-16 text-center">
        <p className="font-display text-display leading-none font-semibold tracking-[-0.04em] text-[var(--brand-leaf)]">
          {code}
        </p>
        <h1 className="mt-6 font-display text-page leading-tight font-semibold tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mt-3 text-body leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="mt-8 flex flex-col gap-2 sm:flex-row">{children}</div>
      </div>
    </main>
  )
}
