import { useId } from "react"
import { cn } from "@/lib/utils"

export default function LogoMark({ className }: { className?: string }) {
  const clipId = useId()
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("size-7 shrink-0", className)}
    >
      <rect width="32" height="32" rx="9" fill="var(--brand-leaf)" />
      <clipPath id={clipId}>
        <circle cx="12.6" cy="16" r="6.6" />
      </clipPath>
      <circle
        cx="19.4"
        cy="16"
        r="6.6"
        fill="white"
        clipPath={`url(#${clipId})`}
      />
      <circle
        cx="12.6"
        cy="16"
        r="6.6"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
      <circle
        cx="19.4"
        cy="16"
        r="6.6"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  )
}
