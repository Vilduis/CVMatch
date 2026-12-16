import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, Check, CircleAlert } from "lucide-react"
import { Container } from "@/components/marketing/container"
import { Button } from "@/components/ui/button"
import { SUPPORT_EMAIL } from "@/lib/faq"
import { isPlanId, PLANS } from "@/lib/plans"
import { stripe } from "@/lib/stripe"
import { cn } from "@/lib/utils"

export const metadata = { title: "Pago — CVMatch" }

type Purchase = { credits: number; plan: string; total: string | null }

async function getPurchase(sessionId?: string): Promise<Purchase | null> {
  if (!sessionId) return null
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    if (session.payment_status !== "paid") return null
    const planId = session.metadata?.planId
    return {
      credits: parseInt(session.metadata?.credits ?? "0", 10),
      plan: isPlanId(planId) ? PLANS[planId].nombre : "",
      total:
        session.amount_total != null && session.currency
          ? new Intl.NumberFormat("es-PE", {
              style: "currency",
              currency: session.currency.toUpperCase(),
            }).format(session.amount_total / 100)
          : null,
    }
  } catch {
    // session_id inválido o de otra cuenta de Stripe
    return null
  }
}

export default async function ExitoPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams
  const purchase = await getPurchase(session_id)

  return (
    <main className="hero-wash">
      <Container className="flex min-h-[calc(100svh-4rem)] items-center justify-center py-16">
        {purchase ? <Success purchase={purchase} /> : <Failure />}
      </Container>
    </main>
  )
}

function Success({ purchase }: { purchase: Purchase }) {
  const rows = [
    purchase.plan && { label: "Plan", value: purchase.plan },
    purchase.total && { label: "Total pagado", value: purchase.total },
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <ResultCard
      tone="success"
      title="Pago confirmado"
      description="Tus créditos se suman a tu saldo en unos segundos. No vencen: úsalos cuando quieras."
    >
      <p className="mt-8 font-display text-7xl leading-none font-semibold tracking-[-0.04em] tabular-nums">
        +{purchase.credits}
        <span className="ml-2 text-xl font-medium tracking-normal text-muted-foreground">
          créditos
        </span>
      </p>

      {rows.length > 0 && (
        <dl className="mt-8 divide-y divide-border rounded-2xl border border-border text-left text-sm">
          {rows.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Button asChild size="cta">
          <Link href="/dashboard/analizar">
            Analizar mi CV
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
        <Button asChild size="cta" variant="outline" className="bg-card">
          <Link href="/dashboard/creditos">Ver mis créditos</Link>
        </Button>
      </div>
    </ResultCard>
  )
}

function Failure() {
  return (
    <ResultCard
      tone="warning"
      title="No pudimos confirmar el pago"
      description="El pago no se completó o el enlace ya no es válido. Si se hizo el cobro, escríbenos y lo revisamos."
    >
      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Button asChild size="cta">
          <Link href="/#precios">
            Volver a los planes
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
        <Button asChild size="cta" variant="outline" className="bg-card">
          <a href={`mailto:${SUPPORT_EMAIL}`}>Contactar a soporte</a>
        </Button>
      </div>
    </ResultCard>
  )
}

function ResultCard({
  tone,
  title,
  description,
  children,
}: {
  tone: "success" | "warning"
  title: string
  description: string
  children: ReactNode
}) {
  const Icon = tone === "success" ? Check : CircleAlert
  return (
    <section className="w-full max-w-lg rounded-[2rem] border border-border bg-card p-6 text-center shadow-[var(--shadow-lg)] sm:p-10">
      <span
        className={cn(
          "mx-auto flex size-14 items-center justify-center rounded-2xl",
          tone === "success"
            ? "bg-[var(--brand-leaf)] text-white"
            : "bg-[oklch(0.960_0.050_85)] text-[oklch(0.420_0.090_65)]"
        )}
      >
        <Icon
          className="size-6"
          strokeWidth={tone === "success" ? 2.75 : 2}
          aria-hidden
        />
      </span>
      <h1 className="mt-6 font-display text-page leading-tight font-semibold tracking-[-0.03em]">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-sm text-body leading-relaxed text-muted-foreground">
        {description}
      </p>
      {children}
    </section>
  )
}
