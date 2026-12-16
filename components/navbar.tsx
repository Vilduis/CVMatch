"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, LogOut } from "lucide-react"
import { signOutAction } from "@/app/actions"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useClientSession } from "@/hooks/use-client-session"
import { cn } from "@/lib/utils"
import LogoMark from "./logo-mark"
import { MARKETING_LINKS, SECTION_IDS } from "./marketing/links"
import { useActiveSection } from "./marketing/scroll"
import { SectionLink } from "./marketing/section-link"
import MobileMenu from "./mobile-menu"
import { Container } from "./marketing/container"

export default function Navbar() {
  const { session, loading } = useClientSession()
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled
          ? "border-b border-border bg-background/85 supports-backdrop-filter:backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogoMark />
          <span className="font-display text-title font-semibold tracking-tight">
            CVMatch
          </span>
        </Link>

        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 md:flex"
        >
          {MARKETING_LINKS.map(({ label, href }) => {
            const current = active === href.split("#")[1]
            return (
              <SectionLink
                key={href}
                href={href}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground",
                  current
                    ? "bg-[var(--brand-wash)] text-[var(--brand-deep)]"
                    : "text-muted-foreground"
                )}
              >
                {label}
              </SectionLink>
            )
          })}

          <div className="ml-3 h-4 w-px bg-border/60" aria-hidden />

          {session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="ml-2 flex items-center gap-2 rounded-md py-1 pr-2.5 pl-1 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Avatar className="size-7">
                    <AvatarImage
                      src={session.user.image ?? ""}
                      alt={session.user.name ?? ""}
                    />
                    <AvatarFallback className="bg-muted text-2xs font-semibold">
                      {session.user.name?.[0]?.toUpperCase() ?? "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden text-caption font-medium md:inline">
                    {session.user.name?.split(" ")[0] ?? "Cuenta"}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="truncate text-sm font-medium">
                    {session.user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {session.user.email}
                  </p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/analizar">
                    <ArrowUpRight className="size-3.5" />
                    Ir al dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild variant="destructive">
                  <form action={signOutAction}>
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2"
                    >
                      <LogOut className="size-3.5" />
                      Cerrar sesión
                    </button>
                  </form>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div
              aria-hidden={loading}
              className={cn(
                "ml-2 flex items-center gap-1.5",
                loading && "invisible"
              )}
            >
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="h-9 rounded-full px-3 text-sm"
              >
                <Link href="/auth?tab=login">Iniciar sesión</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="h-9 rounded-full px-4 text-sm"
              >
                <Link href="/auth?tab=registro">Empezar gratis</Link>
              </Button>
            </div>
          )}
        </nav>

        <div className="flex items-center md:hidden">
          <MobileMenu session={session} loading={loading} />
        </div>
      </Container>
    </header>
  )
}
