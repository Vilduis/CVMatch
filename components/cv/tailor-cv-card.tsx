"use client"

import { useActionState } from "react"
import Link from "next/link"
import { ArrowRight, FileText, Loader2, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  createTailoredCv,
  type TailorState,
} from "@/app/(app)/dashboard/resultado/[id]/actions"

export default function TailorCvCard({
  analysisId,
  hasTailored,
  credits,
}: {
  analysisId: string
  hasTailored: boolean
  credits: number
}) {
  const [state, formAction, pending] = useActionState<TailorState>(
    () => createTailoredCv(analysisId),
    null
  )

  return (
    <section className="flex flex-col gap-5 rounded-3xl border border-[var(--brand-leaf)]/30 bg-[var(--brand-wash)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-card text-[var(--brand-deep)] shadow-[var(--shadow-sm)]">
          <FileText className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-title font-semibold tracking-tight">
            Adapta tu CV a esta oferta
          </h2>
          <p className="mt-1 max-w-prose text-sm leading-relaxed text-foreground/75">
            Reescribimos tus bullets con los términos del puesto, sin inventar
            nada. Revisas cada cambio y descargas el PDF en formato Harvard.
          </p>
          {state?.error && (
            <p role="alert" className="mt-2 text-sm text-destructive">
              {state.error}
            </p>
          )}
        </div>
      </div>

      {hasTailored ? (
        <Button asChild size="cta" className="shrink-0">
          <Link href={`/dashboard/resultado/${analysisId}/cv`}>
            Ver mi CV adaptado
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      ) : credits > 0 ? (
        <form action={formAction} className="shrink-0">
          <Button
            type="submit"
            size="cta"
            disabled={pending}
            className="w-full"
          >
            {pending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Adaptando tu CV…
              </>
            ) : (
              <>
                <Wand2 className="size-4" aria-hidden />
                Adaptar CV · 1 crédito
              </>
            )}
          </Button>
        </form>
      ) : (
        <Button
          asChild
          size="cta"
          variant="outline"
          className="shrink-0 bg-card"
        >
          <Link href="/dashboard/creditos">Recargar créditos</Link>
        </Button>
      )}
    </section>
  )
}
