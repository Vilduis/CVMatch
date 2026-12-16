import { eq } from "drizzle-orm"
import { LogOut, Mail } from "lucide-react"
import { signOutAction } from "@/app/actions"
import { db } from "@/db"
import { analyses } from "@/db/schema"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PageHeader } from "@/components/dashboard/page-header"
import { DashboardSection } from "@/components/dashboard/section"
import { LinkList, LinkRow } from "@/components/dashboard/link-list"
import { StatGrid, type Stat } from "@/components/dashboard/stat-grid"
import { Button } from "@/components/ui/button"
import { getCurrentUser } from "@/lib/current-user"
import { formatDate } from "@/lib/format"
import { DeleteAccountDialog } from "./delete-account-dialog"

export const metadata = { title: "Perfil — CVMatch" }

export default async function PerfilPage() {
  const dbUser = await getCurrentUser()

  const analysisCount = await db.$count(
    analyses,
    eq(analyses.userId, dbUser.id)
  )

  const summary: Stat[] = [
    { label: "Créditos", value: String(dbUser.credits) },
    { label: "Análisis realizados", value: String(analysisCount) },
    {
      label: "Miembro desde",
      value: formatDate(dbUser.createdAt, { month: "long", year: "numeric" }),
    },
  ]

  const initial = dbUser.name?.[0]?.toUpperCase() ?? "U"

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Perfil" description="Tu cuenta y resumen de uso." />

      <section className="flex flex-col items-start gap-5 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center sm:p-7">
        <Avatar className="size-14 shrink-0 sm:size-16">
          <AvatarImage src={dbUser.image ?? ""} alt="" />
          <AvatarFallback className="bg-[var(--brand-wash)] text-lg font-semibold text-[var(--brand-deep)]">
            {initial}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-xl font-semibold tracking-tight">
            {dbUser.name ?? "Sin nombre"}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Mail className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{dbUser.email}</span>
          </p>
          <p className="mt-1 text-caption text-muted-foreground">
            Cuenta conectada con Google
          </p>
        </div>

        <form action={signOutAction} className="w-full sm:w-auto">
          <Button
            type="submit"
            variant="outline"
            size="cta"
            className="w-full sm:w-auto"
          >
            <LogOut className="size-4" aria-hidden />
            Cerrar sesión
          </Button>
        </form>
      </section>

      <DashboardSection id="resumen" title="Resumen">
        <StatGrid stats={summary} />
      </DashboardSection>

      <DashboardSection id="accesos" title="Accesos rápidos">
        <LinkList>
          <LinkRow
            href="/dashboard/creditos"
            title="Recargar créditos"
            description="Revisa tu saldo y compra un paquete."
          />
          <LinkRow
            href="/dashboard/historial"
            title="Ver historial"
            description="Todos tus análisis anteriores."
          />
          <LinkRow
            href="/dashboard/cvs"
            title="Mis CVs adaptados"
            description="Edita o descarga tus CVs en PDF."
          />
        </LinkList>
      </DashboardSection>

      <DashboardSection id="privacidad" title="Privacidad y datos">
        <div className="flex flex-col items-start gap-4 rounded-3xl border border-destructive/30 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <p className="text-body font-medium">Eliminar cuenta</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Borra tu cuenta, créditos, análisis y CVs de forma permanente.
            </p>
          </div>
          <DeleteAccountDialog />
        </div>
      </DashboardSection>
    </div>
  )
}
