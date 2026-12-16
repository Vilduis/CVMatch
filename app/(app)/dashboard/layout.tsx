import type { ReactNode } from "react"
import type { Metadata } from "next"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardTopbar } from "@/components/dashboard-topbar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { getCurrentUser } from "@/lib/current-user"

export const metadata: Metadata = { robots: { index: false, follow: false } }

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const user = await getCurrentUser()

  return (
    <SidebarProvider>
      <AppSidebar
        user={{ name: user.name, email: user.email, image: user.image }}
      />
      <SidebarInset className="bg-background">
        <DashboardTopbar credits={user.credits} />
        <main className="relative flex-1">
          <div
            aria-hidden
            className="dash-wash pointer-events-none absolute inset-x-0 top-0 h-72"
          />
          <div className="relative mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
            {children}
          </div>
        </main>
      </SidebarInset>
      <Toaster richColors position="top-right" />
    </SidebarProvider>
  )
}
