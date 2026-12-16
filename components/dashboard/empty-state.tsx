import type { ComponentType, ReactNode } from "react"

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  title: string
  description: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center rounded-[1.75rem] border border-border bg-card px-6 py-12 text-center shadow-[var(--shadow-sm)] sm:py-16">
      <EmptyIllustration icon={Icon} />
      <h2 className="mt-7 font-display text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

// Mini tarjeta de producto en blanco, en la línea de las ilustraciones de la landing
function EmptyIllustration({
  icon: Icon,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
}) {
  return (
    <div
      aria-hidden
      className="tile-wash flex h-36 w-full max-w-72 items-center justify-center rounded-3xl border border-border"
    >
      <div className="relative w-48">
        <div className="absolute inset-x-4 -top-2 h-full rounded-2xl border border-border bg-card/60" />
        <div className="relative flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 text-left shadow-[var(--shadow-md)]">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-wash)] text-[var(--brand-deep)]">
            <Icon className="size-4" strokeWidth={1.75} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="h-2 w-4/5 rounded-full bg-foreground/15" />
            <span className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
          </span>
          <span className="h-5 w-7 shrink-0 rounded-full border border-dashed border-border" />
        </div>
      </div>
    </div>
  )
}
