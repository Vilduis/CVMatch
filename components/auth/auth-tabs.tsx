"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, CircleAlert, Lock, Sparkles, Wallet } from "lucide-react"
import { loginWithGoogle, registerWithGoogle } from "@/app/actions"
import LogoMark from "@/components/logo-mark"
import { AnalysisMock } from "@/components/marketing/analysis-mock"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import GoogleButton from "./google-button"

export type AuthTab = "login" | "registro"

const trigger =
  "text-sm data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-[var(--shadow-sm)]"

// Paneles apilados en la misma celda para que el formulario no cambie de altura
const panel =
  "col-start-1 row-start-1 flex flex-col gap-4 transition-opacity duration-200 data-[state=inactive]:invisible data-[state=inactive]:opacity-0"

const copy: Record<AuthTab, { title: string; lead: string }> = {
  login: {
    title: "Hola de nuevo",
    lead: "Retoma tus análisis, tu historial y tus CVs adaptados.",
  },
  registro: {
    title: "Descubre tu match antes de postular",
    lead: "Compara tu CV con una oferta real, requisito por requisito.",
  },
}

const perks = [
  { icon: Sparkles, text: "5 créditos gratis al crear tu cuenta" },
  { icon: Wallet, text: "Sin tarjeta ni suscripción" },
  { icon: Lock, text: "Solo guardamos el texto de tu CV" },
]

interface AuthTabsProps {
  defaultTab: AuthTab
  error: { tab: AuthTab; message: string } | null
}

export default function AuthTabs({ defaultTab, error }: AuthTabsProps) {
  const [tab, setTab] = useState<AuthTab>(defaultTab)

  function handleTabChange(value: string) {
    setTab(value as AuthTab)
    const url = new URL(window.location.href)
    url.searchParams.set("tab", value)
    url.searchParams.delete("error")
    window.history.replaceState(null, "", url)
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoMark />
            <span className="font-display text-title font-semibold tracking-tight">
              CVMatch
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-caption text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Volver al inicio
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">
            <h1 className="flex min-h-[2.16em] items-end font-display text-4xl leading-[1.08] font-semibold tracking-[-0.035em]">
              {copy[tab].title}
            </h1>
            <p className="mt-3 text-body leading-relaxed text-muted-foreground">
              {copy[tab].lead}
            </p>

            <Tabs
              value={tab}
              onValueChange={handleTabChange}
              className="mt-8 gap-5"
            >
              <TabsList variant="pill" className="grid w-full grid-cols-2">
                <TabsTrigger value="login" className={trigger}>
                  Iniciar sesión
                </TabsTrigger>
                <TabsTrigger value="registro" className={trigger}>
                  Crear cuenta
                </TabsTrigger>
              </TabsList>

              <div className="grid">
                <TabsContent value="login" forceMount className={panel}>
                  <p className="text-sm text-muted-foreground">
                    Usa la cuenta de Google con la que te registraste.
                  </p>
                  {error?.tab === "login" && (
                    <ErrorAlert message={error.message} />
                  )}
                  <form action={loginWithGoogle}>
                    <GoogleButton>Continuar con Google</GoogleButton>
                  </form>
                </TabsContent>

                <TabsContent value="registro" forceMount className={panel}>
                  <p className="text-sm text-muted-foreground">
                    Crea tu cuenta en un clic y empieza con 5 créditos.
                  </p>
                  {error?.tab === "registro" && (
                    <ErrorAlert message={error.message} />
                  )}
                  <form action={registerWithGoogle}>
                    <GoogleButton>Registrarme con Google</GoogleButton>
                  </form>
                </TabsContent>
              </div>
            </Tabs>

            <ul className="mt-8 space-y-2.5 border-t border-border pt-6 text-sm text-muted-foreground">
              {perks.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Icon
                    className="size-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>

      <aside
        aria-label="Ejemplo de análisis"
        className="relative hidden overflow-hidden p-3 lg:block"
      >
        <div className="never-band flex h-full flex-col justify-center gap-14 rounded-[2rem] px-12 py-16 xl:px-20">
          <div className="pt-10">
            <AnalysisMock />
          </div>
          <p className="mx-auto max-w-md text-center font-display text-xl leading-snug font-medium tracking-[-0.02em] text-[var(--brand-deep)]">
            Tu puntaje sale de los requisitos de la oferta, no de la impresión
            del modelo.
          </p>
        </div>
      </aside>
    </div>
  )
}

function ErrorAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex gap-2.5 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-foreground"
    >
      <CircleAlert
        className="mt-0.5 size-4 shrink-0 text-destructive"
        aria-hidden
      />
      <p>{message}</p>
    </div>
  )
}
