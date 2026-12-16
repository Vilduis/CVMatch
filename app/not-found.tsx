import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"
import { Button } from "@/components/ui/button"

export const metadata = { title: "Página no encontrada — CVMatch" }

export default function NotFound() {
  return (
    <StatusScreen
      code="404"
      title="Esta página no existe"
      description="Puede que el enlace esté mal escrito o que la página se haya movido."
    >
      <Button asChild size="cta">
        <Link href="/">
          Ir al inicio
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Button>
      <Button asChild size="cta" variant="outline" className="bg-card">
        <Link href="/dashboard">Ir a mi panel</Link>
      </Button>
    </StatusScreen>
  )
}
