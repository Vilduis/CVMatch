import Link from "next/link"
import { ArrowRight, FileSearch } from "lucide-react"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Button } from "@/components/ui/button"

export default function DashboardNotFound() {
  return (
    <EmptyState
      icon={FileSearch}
      title="No encontramos lo que buscas"
      description="Puede que este análisis o CV se haya eliminado, o que el enlace no sea de tu cuenta."
      action={
        <Button asChild size="cta">
          <Link href="/dashboard/historial">
            Ver mi historial
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      }
    />
  )
}
