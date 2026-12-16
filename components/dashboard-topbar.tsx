"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Coins, Plus } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

const segmentLabels: Record<string, string> = {
  dashboard: "Dashboard",
  analizar: "Analizar",
  historial: "Historial",
  resultado: "Resultado",
  creditos: "Créditos",
  perfil: "Perfil",
  cv: "CV adaptado",
  cvs: "Mis CVs",
  soporte: "Soporte",
}

interface TopbarProps {
  credits: number
}

export function DashboardTopbar({ credits }: TopbarProps) {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/85 px-3 supports-backdrop-filter:backdrop-blur-md sm:px-5">
      <SidebarTrigger className="-ml-1 size-8 text-muted-foreground hover:text-foreground" />

      <div className="mx-1 h-4 w-px bg-border" aria-hidden />

      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList className="text-sm">
          {segments.map((seg, i) => {
            const isLast = i === segments.length - 1
            // Oculta el uuid de resultado/[id]
            const isDynamicId = i > 0 && segments[i - 1] === "resultado"
            if (isDynamicId) return null

            const label =
              segmentLabels[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1)
            const href = "/" + segments.slice(0, i + 1).join("/")

            return (
              <span key={href} className="contents">
                {i > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="font-medium">
                      {label}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={href}>{label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </span>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-2">
        <CreditsBadge credits={credits} />
        <Button
          asChild
          size="sm"
          className="hidden h-9 gap-1.5 rounded-full px-4 text-caption sm:inline-flex"
        >
          <Link href="/dashboard/analizar">
            <Plus className="size-3.5" aria-hidden />
            Nuevo análisis
          </Link>
        </Button>
      </div>
    </header>
  )
}

function CreditsBadge({ credits }: { credits: number }) {
  const low = credits <= 2
  return (
    <Link
      href="/dashboard/creditos"
      aria-label={`${credits} créditos disponibles. Ver créditos`}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-caption font-medium transition-colors",
        low
          ? "border-[var(--warning)]/35 bg-[oklch(0.975_0.035_85)] text-[oklch(0.420_0.090_65)] hover:border-[var(--warning)]/60"
          : "border-border bg-card text-foreground hover:bg-muted"
      )}
    >
      <Coins className="size-3.5 opacity-70" aria-hidden />
      <span className="tabular-nums">{credits}</span>
      <span className="text-muted-foreground max-sm:sr-only">
        {credits === 1 ? "crédito" : "créditos"}
      </span>
    </Link>
  )
}
