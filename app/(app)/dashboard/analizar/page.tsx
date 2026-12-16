import { PageHeader } from "@/components/dashboard/page-header"
import { getCurrentUser } from "@/lib/current-user"
import AnalizarForm from "./form"

export const metadata = { title: "Nuevo análisis — CVMatch" }

export default async function AnalizarPage() {
  const { credits } = await getCurrentUser()

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Nuevo análisis"
        description="Sube tu CV y pega la oferta completa. Te devolvemos el match requisito por requisito, tus brechas y qué cambiar antes de postular."
      />
      <AnalizarForm credits={credits} />
    </div>
  )
}
