"use client"

import { useEffect } from "react"
import Link from "next/link"
import { CircleAlert, RotateCw } from "lucide-react"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Button } from "@/components/ui/button"

export default function DashboardError({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <EmptyState
      icon={CircleAlert}
      title="No pudimos cargar esta sección"
      description="Fue un problema nuestro, no de tu cuenta. Vuelve a intentarlo; tus créditos y análisis siguen a salvo."
      action={
        <div className="flex flex-col items-center gap-2 sm:flex-row">
          <Button size="cta" onClick={() => retry()}>
            <RotateCw className="size-4" aria-hidden />
            Reintentar
          </Button>
          <Button asChild size="cta" variant="ghost">
            <Link href="/dashboard/soporte">Contactar a soporte</Link>
          </Button>
        </div>
      }
    />
  )
}
