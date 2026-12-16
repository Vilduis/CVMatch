import { Lock } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { DashboardSection } from "@/components/dashboard/section"
import { PricingCards } from "@/components/marketing/pricing-cards"
import { getCurrentUser } from "@/lib/current-user"
import { cn } from "@/lib/utils"

export const metadata = { title: "Créditos — CVMatch" }

export default async function CreditosPage() {
  const { credits } = await getCurrentUser()
  const isEmpty = credits === 0

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Créditos"
        description="Cada análisis o CV adaptado usa 1 crédito. Pagas una vez y los créditos no vencen."
      />

      <section
        aria-label="Saldo"
        className={cn(
          "flex flex-col gap-4 rounded-3xl border p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8",
          isEmpty
            ? "border-[var(--warning)]/30 bg-[oklch(0.980_0.025_85)]"
            : "border-[var(--brand-leaf)]/30 bg-[var(--brand-wash)]"
        )}
      >
        <div>
          <p className="text-sm text-foreground/70">Saldo disponible</p>
          <p className="mt-2 font-display text-display leading-none font-semibold tracking-[-0.04em] tabular-nums">
            {credits}
            <span className="ml-2 text-xl font-medium tracking-normal text-foreground/60">
              {credits === 1 ? "crédito" : "créditos"}
            </span>
          </p>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-foreground/75 sm:text-right">
          {isEmpty
            ? "Recarga un paquete para seguir analizando ofertas."
            : credits === 1
              ? "Te alcanza para 1 análisis o 1 CV adaptado."
              : `Te alcanza para ${credits} análisis o CVs adaptados.`}
        </p>
      </section>

      <DashboardSection
        id="recargar"
        title="Recargar créditos"
        className="gap-5"
      >
        <PricingCards />
        <p className="inline-flex items-center gap-1.5 text-caption text-muted-foreground">
          <Lock className="size-3.5" aria-hidden />
          Pago seguro con Stripe · Precios en soles (PEN)
        </p>
      </DashboardSection>
    </div>
  )
}
