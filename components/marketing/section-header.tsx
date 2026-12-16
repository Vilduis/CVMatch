import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  id,
  className,
}: {
  title: ReactNode
  subtitle?: ReactNode
  align?: "center" | "left"
  id?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2
        id={id}
        className="font-display text-page leading-[1.1] font-semibold tracking-[-0.03em] sm:text-headline"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-body leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
