import { Plus } from "lucide-react"

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq divide-y divide-border rounded-[1.5rem] border border-border bg-card px-5 sm:px-7">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg py-4 text-body font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <Plus
              className="faq-icon size-4 shrink-0 text-primary"
              strokeWidth={2.25}
              aria-hidden
            />
            {q}
          </summary>
          <p className="pr-2 pb-5 pl-7 text-sm leading-relaxed text-muted-foreground">
            {a}
          </p>
        </details>
      ))}
    </div>
  )
}
