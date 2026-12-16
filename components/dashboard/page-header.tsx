import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export function PageHeader({
  title,
  description,
  action,
  back,
}: {
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  back?: { href: string; label: string }
}) {
  return (
    <header className="flex flex-col gap-4">
      {back && (
        <Link
          href={back.href}
          className="inline-flex w-fit items-center gap-1.5 text-caption text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-page leading-tight font-semibold tracking-[-0.03em]">
            {title}
          </h1>
          {description && (
            <p className="mt-1.5 max-w-2xl text-body leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
    </header>
  )
}
