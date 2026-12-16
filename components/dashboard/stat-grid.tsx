import { cn } from "@/lib/utils"

export type Stat = { label: string; value: string; suffix?: string }

export function StatGrid({
  stats,
  className,
}: {
  stats: Stat[]
  className?: string
}) {
  return (
    <dl
      className={cn(
        "divide-y divide-border overflow-hidden rounded-2xl border border-border bg-(image:--wash-tile) shadow-[var(--shadow-sm)] sm:grid sm:grid-cols-3 sm:gap-3 sm:divide-y-0 sm:overflow-visible sm:border-0 sm:bg-none sm:shadow-none",
        className
      )}
    >
      {stats.map(({ label, value, suffix }) => (
        <div
          key={label}
          className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:block sm:rounded-2xl sm:border sm:border-border sm:bg-(image:--wash-tile) sm:py-4 sm:shadow-[var(--shadow-sm)]"
        >
          <dt className="text-caption text-muted-foreground">{label}</dt>
          <dd className="font-display text-xl leading-none font-semibold tracking-[-0.03em] tabular-nums sm:mt-1 sm:text-stat">
            {value}
            {suffix && (
              <span className="ml-0.5 text-caption font-medium tracking-normal text-muted-foreground">
                {suffix}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
