"use client"

import { useEffect } from "react"
import Link from "next/link"
import { RotateCw } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"
import { Button } from "@/components/ui/button"

export default function Error({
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
    <StatusScreen
      code="Ups"
      title="Algo salió mal"
      description="Tuvimos un problema al cargar esta página. Vuelve a intentarlo; si sigue pasando, escríbenos."
    >
      <Button size="cta" onClick={() => retry()}>
        <RotateCw className="size-4" aria-hidden />
        Reintentar
      </Button>
      <Button asChild size="cta" variant="outline" className="bg-card">
        <Link href="/">Ir al inicio</Link>
      </Button>
    </StatusScreen>
  )
}
