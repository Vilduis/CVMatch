import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function LinkList({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-sm)]">
      {children}
    </div>
  )
}

export function LinkRow({
  href,
  title,
  description,
}: {
  href: string
  title: string
  description: string
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 border-t border-border px-5 py-4 transition-colors first:border-t-0 hover:bg-muted/50 sm:px-6"
    >
      <div className="min-w-0">
        <p className="text-body font-medium">{title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
      <ChevronRight
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  )
}
