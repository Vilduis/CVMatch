import type { ReactNode } from "react"
import Navbar from "@/components/navbar"
import { SiteFooter } from "@/components/marketing/site-footer"
import { Toaster } from "@/components/ui/sonner"

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <SiteFooter />
      <Toaster richColors position="top-right" />
    </>
  )
}
