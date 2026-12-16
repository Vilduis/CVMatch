import { Mail } from "lucide-react"
import { LinkList, LinkRow } from "@/components/dashboard/link-list"
import { PageHeader } from "@/components/dashboard/page-header"
import { DashboardSection } from "@/components/dashboard/section"
import { FaqList } from "@/components/marketing/faq-list"
import { Button } from "@/components/ui/button"
import { FAQS, SUPPORT_EMAIL } from "@/lib/faq"

export const metadata = { title: "Soporte — CVMatch" }

const CHECKLIST = [
  "El correo de tu cuenta",
  "Qué intentabas hacer y qué pasó",
  "Si es sobre un pago, el recibo de Stripe",
]

export default function SoportePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Ayuda y soporte"
        description="Respuestas rápidas a las dudas más comunes y cómo escribirnos si algo no funciona."
      />

      <section className="panel-wash grid gap-6 rounded-[1.75rem] border border-border p-6 shadow-[var(--shadow-sm)] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10 sm:p-8">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">
            Escríbenos
          </h2>
          <p className="mt-2 max-w-prose text-body leading-relaxed text-muted-foreground">
            Para que lo resolvamos más rápido, incluye:
          </p>
          <ul className="mt-3 flex flex-col gap-1.5 text-sm">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-[var(--brand-leaf)]"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <Button asChild size="cta">
            <a href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail className="size-4" aria-hidden />
              Escribir a soporte
            </a>
          </Button>
          <p className="text-center text-caption text-muted-foreground sm:text-right">
            {SUPPORT_EMAIL}
          </p>
        </div>
      </section>

      <DashboardSection id="faq" title="Preguntas frecuentes">
        <FaqList items={FAQS} />
      </DashboardSection>

      <DashboardSection id="cuenta" title="Tu cuenta">
        <LinkList>
          <LinkRow
            href="/dashboard/creditos"
            title="Créditos y pagos"
            description="Tu saldo y los paquetes disponibles."
          />
          <LinkRow
            href="/dashboard/perfil"
            title="Privacidad y datos"
            description="Cerrar sesión o eliminar tu cuenta y tus datos."
          />
        </LinkList>
      </DashboardSection>
    </div>
  )
}
