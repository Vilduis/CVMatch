import { Check } from "lucide-react"
import BuyButton from "@/components/buy-button"
import { PLAN_BENEFITS, plansList, pricePerCredit } from "@/lib/plans"
import { cn } from "@/lib/utils"

export function PricingCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
      {plansList.map((plan) => {
        const featured = plan.popular
        return (
          <article
            key={plan.id}
            className={cn(
              "flex flex-col rounded-[1.75rem] border p-2",
              featured
                ? "border-foreground bg-foreground text-background shadow-[var(--shadow-lg)]"
                : "border-border bg-card shadow-[var(--shadow-sm)]"
            )}
          >
            <div
              className={cn(
                "rounded-[1.4rem] p-5 sm:p-6",
                featured
                  ? "bg-[linear-gradient(160deg,oklch(0.930_0.070_142),oklch(0.985_0.010_142))] text-foreground"
                  : "bg-muted/60"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-title font-semibold tracking-tight">
                  {plan.nombre}
                </h3>
                {featured && (
                  <span className="rounded-full bg-foreground px-2.5 py-0.5 text-2xs font-medium text-background">
                    Recomendado
                  </span>
                )}
              </div>
              <p className="mt-1 min-h-[2.6em] text-caption leading-snug text-muted-foreground">
                {plan.descripcion}
              </p>

              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="text-lg font-medium text-muted-foreground">
                  S/
                </span>
                <span className="font-display text-5xl leading-none font-semibold tracking-[-0.03em]">
                  {plan.precio}
                </span>
              </p>
              <p className="mt-2 text-caption text-muted-foreground">
                {plan.credits} créditos · S/ {pricePerCredit(plan)} por análisis
              </p>

              <div className="mt-6">
                <BuyButton
                  planId={plan.id}
                  credits={plan.credits}
                  variant={featured ? "default" : "outline"}
                  size="cta"
                  className="w-full"
                />
              </div>
            </div>

            <ul className="flex-1 space-y-3 px-5 pt-6 pb-5 text-sm sm:px-6">
              {PLAN_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      featured
                        ? "text-[oklch(0.800_0.150_142)]"
                        : "text-primary"
                    )}
                    strokeWidth={2.25}
                    aria-hidden
                  />
                  <span
                    className={
                      featured ? "text-background/85" : "text-foreground/85"
                    }
                  >
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        )
      })}
    </div>
  )
}
