import type { ReactNode } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowRightLeft,
  BadgeCheck,
  BookOpenCheck,
  FileText,
  FileUp,
  GraduationCap,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Wallet,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AnalysisMock,
  ScoreBar,
  StatusChip,
} from "@/components/marketing/analysis-mock"
import { Container } from "@/components/marketing/container"
import { FaqList } from "@/components/marketing/faq-list"
import { SectionLink } from "@/components/marketing/section-link"
import { PricingCards } from "@/components/marketing/pricing-cards"
import { SectionHeader } from "@/components/marketing/section-header"
import { SAMPLE_SCORE } from "@/components/marketing/sample-analysis"
import { FAQS } from "@/lib/faq"
import { INTERVIEW_THRESHOLD } from "@/lib/score"

const facts = [
  { icon: Sparkles, text: "5 créditos gratis, sin tarjeta" },
  { icon: Wallet, text: "Pago único, sin suscripción" },
  { icon: Lock, text: "Solo guardamos el texto de tu CV" },
]

const audiences = [
  {
    icon: GraduationCap,
    title: "Juniors buscando su primer puesto",
    desc: "Descubre qué requisitos ya cubres aunque no los hayas escrito, y cómo evidenciarlos en tu CV.",
  },
  {
    icon: ArrowRightLeft,
    title: "Devs que cambian de stack",
    desc: "Ve qué tecnologías equivalentes cuentan a tu favor y cuál es la brecha real que te falta cerrar.",
  },
  {
    icon: Layers,
    title: "Seniors postulando a varias ofertas",
    desc: "Prioriza las ofertas con mejor match y adapta tu CV para cada una sin reescribirlo desde cero.",
  },
]

const steps = [
  {
    title: "Sube tu CV",
    desc: "PDF o Word. Extraemos el texto en segundos y descartamos el archivo.",
    mock: <UploadMock />,
  },
  {
    title: "Pega la oferta",
    desc: "Copia la descripción completa del puesto al que quieres postular.",
    mock: <OfferMock />,
  },
  {
    title: "Recibe tu análisis",
    desc: "Puntaje, brechas y mejoras concretas. Si quieres, adapta tu CV a esa oferta.",
    mock: <ResultMock />,
  },
]

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <HowItWorks />
      <Features />
      <Audience />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  )
}

function PrimaryCta({
  children = "Analizar mi CV gratis",
}: {
  children?: ReactNode
}) {
  return (
    <Button asChild size="cta">
      <Link href="/auth?tab=registro">
        {children}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </Button>
  )
}

function Hero() {
  return (
    <section className="hero-wash relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
        <div className="max-w-2xl min-w-0">
          <h1 className="font-display text-headline leading-[1.02] font-semibold tracking-[-0.04em] sm:text-display">
            Descubre tu <span className="text-[var(--brand-leaf)]">match</span>
            <br />
            antes de postular
          </h1>
          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-muted-foreground sm:text-title">
            Compara tu CV con la oferta requisito por requisito, cierra tus
            brechas y adapta tu CV sin inventar experiencia. Hecho para perfiles
            tech en Latinoamérica.
          </p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 [&>a]:justify-center">
            <PrimaryCta />
            <Button asChild size="cta" variant="ghost">
              <SectionLink href="#como-funciona">Ver cómo funciona</SectionLink>
            </Button>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-4">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5">
                <Icon
                  className="size-4 text-primary"
                  strokeWidth={1.75}
                  aria-hidden
                />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 sm:pb-6">
          <AnalysisMock />
        </div>
      </Container>
    </section>
  )
}

function Tile({
  title,
  desc,
  children,
  className = "",
}: {
  title: string
  desc: string
  children: ReactNode
  className?: string
}) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card ${className}`}
    >
      <div className="tile-wash flex flex-1 items-center justify-center p-5 sm:p-7">
        {children}
      </div>
      <div className="p-6 pt-5 sm:p-7 sm:pt-5">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {desc}
        </p>
      </div>
    </article>
  )
}

function Features() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="funciones"
          title="Todo lo que necesitas para postular con criterio"
          subtitle="Un análisis que se lee en dos minutos y te dice qué hacer después, no solo un número."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
          <Tile
            className="lg:col-span-2"
            title="Un puntaje que no se infla"
            desc="Sale de la tabla de requisitos de la oferta, no de la impresión del modelo: cada uno se evalúa contra la evidencia escrita en tu CV y los obligatorios pesan el triple."
          >
            <WeightsMock />
          </Tile>

          <Tile
            className="lg:row-span-2"
            title="Tu CV adaptado, sin inventar"
            desc="Reescribe tus bullets con los términos de la oferta usando solo hechos de tu CV. Las métricas que faltan quedan [entre corchetes] y te avisa si un término no estaba en tu CV. Lo descargas en PDF formato Harvard."
          >
            <TailorMock />
          </Tile>

          <Tile
            title="Fortalezas y brechas"
            desc="Lo que te haría pasar el filtro y lo que puede costarte la entrevista, ordenado por impacto."
          >
            <GapsMock />
          </Tile>

          <Tile
            title="Preguntas de entrevista"
            desc={`Con match ${INTERVIEW_THRESHOLD} o más, recibes las preguntas que te harían con guía STAR.`}
          >
            <InterviewMock />
          </Tile>
        </div>
      </Container>
    </section>
  )
}

function WeightsMock() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-baseline justify-between">
        <p className="text-caption text-muted-foreground">
          Puntaje del ejemplo
        </p>
        <p className="font-display text-2xl font-semibold">
          {SAMPLE_SCORE}
          <span className="text-sm text-muted-foreground">/100</span>
        </p>
      </div>
      <ScoreBar className="mt-3" />
      <div
        aria-hidden
        className="mt-5 grid grid-cols-2 gap-x-6 border-b border-border pb-1.5 text-xs font-medium text-muted-foreground"
      >
        <span>Peso del requisito</span>
        <span>Evidencia en tu CV</span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-caption">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-foreground">Obligatorio</dt>
          <dd className="font-semibold tabular-nums">×3</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt>
            <StatusChip status="cumple" />
          </dt>
          <dd className="font-semibold tabular-nums">100%</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-foreground">Deseable</dt>
          <dd className="font-semibold tabular-nums">×1</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt>
            <StatusChip status="parcial" />
          </dt>
          <dd className="font-semibold tabular-nums">50%</dd>
        </div>
        <div />
        <div className="flex items-center justify-between gap-2">
          <dt>
            <StatusChip status="sin_evidencia" />
          </dt>
          <dd className="font-semibold tabular-nums">0%</dd>
        </div>
      </dl>
    </div>
  )
}

function TailorMock() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
        <p className="text-2xs font-medium text-muted-foreground">Original</p>
        <p className="mt-1.5 text-caption leading-relaxed text-muted-foreground line-through decoration-muted-foreground/40">
          Desarrollé pantallas en React para la app de pagos y optimicé su
          carga.
        </p>
      </div>
      <div className="rounded-2xl border border-primary/30 bg-card p-4 shadow-[var(--shadow-md)]">
        <p className="text-2xs font-medium text-primary">Sugerido</p>
        <p className="mt-1.5 text-caption leading-relaxed">
          Desarrollé con React y{" "}
          <mark className="rounded bg-[oklch(0.960_0.050_85)] px-1 text-foreground">
            TypeScript
          </mark>{" "}
          los flujos de la app de pagos y reduje su tiempo de carga en{" "}
          <span className="rounded bg-[var(--brand-wash)] px-1 font-medium text-[var(--brand-deep)]">
            [X%]
          </span>
          .
        </p>
        <p className="mt-3 flex items-start gap-1.5 text-xs leading-snug text-[oklch(0.420_0.090_65)]">
          <TriangleAlert className="mt-px size-3.5 shrink-0" aria-hidden />
          “TypeScript” no está en tu CV original. Tú decides si lo mantienes.
        </p>
      </div>
      <div className="mx-auto w-[86%] rounded-xl border border-border bg-card px-5 py-4 font-cv shadow-[var(--shadow-sm)]">
        <p className="text-center text-xs font-bold tracking-wide">
          MARÍA TORRES
        </p>
        <p className="text-center text-micro text-muted-foreground">
          Lima, Perú · maria@correo.com
        </p>
        <p className="mt-2 border-b border-foreground/60 text-micro font-bold tracking-wider">
          EXPERIENCIA
        </p>
        <p className="mt-1 flex justify-between text-micro font-bold">
          <span>Finanzas Andinas</span>
          <span className="font-normal">2022 – Presente</span>
        </p>
        <p className="text-micro leading-snug text-foreground/80">
          • Desarrollé con React y TypeScript los flujos de la app de pagos…
        </p>
        <p className="mt-2 text-right font-sans text-micro font-medium text-primary">
          PDF formato Harvard
        </p>
      </div>
    </div>
  )
}

function GapsMock() {
  return (
    <div className="w-full max-w-sm space-y-2.5 text-caption">
      {[
        { ok: true, text: "3 años con React y TypeScript en fintech" },
        { ok: true, text: "Integró APIs REST de pagos en producción" },
        { ok: false, text: "Obligatorio: testing con Jest solo mencionado" },
        { ok: false, text: "Sin evidencia de AWS en el CV" },
      ].map(({ ok, text }) => (
        <p
          key={text}
          className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-[var(--shadow-sm)]"
        >
          {ok ? (
            <BadgeCheck
              className="mt-px size-4 shrink-0 text-primary"
              aria-hidden
            />
          ) : (
            <TriangleAlert
              className="mt-px size-4 shrink-0 text-[var(--warning)]"
              aria-hidden
            />
          )}
          <span>
            <span className="sr-only">{ok ? "Fortaleza: " : "Brecha: "}</span>
            {text}
          </span>
        </p>
      ))}
    </div>
  )
}

function InterviewMock() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-md)]">
      <p className="flex items-center gap-2 text-xs font-medium text-[var(--brand-deep)]">
        <BookOpenCheck className="size-4" aria-hidden />
        Desbloqueado · match {SAMPLE_SCORE}
      </p>
      <ol className="mt-3 space-y-2.5 text-caption leading-snug">
        <li className="rounded-xl bg-muted/70 px-3 py-2.5">
          ¿Cómo estructurarías las pruebas de un flujo de pago en React?
        </li>
        <li className="rounded-xl bg-muted/70 px-3 py-2.5">
          Cuéntame de una vez que mejoraste el rendimiento de una pantalla.
          <span className="ml-1 text-2xs font-medium text-muted-foreground">
            STAR
          </span>
        </li>
      </ol>
    </div>
  )
}

function Audience() {
  return (
    <section className="border-y border-border bg-card py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            align="left"
            id="para-quien"
            title="Para perfiles tech que postulan a ofertas concretas"
            subtitle="CVMatch lee tu CV con la oferta al lado, como un reclutador técnico exigente: te dice dónde cumples, dónde no hay evidencia y qué cambiar antes de postular."
          />
          <div className="mt-8">
            <PrimaryCta>Probar con mi CV</PrimaryCta>
          </div>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {audiences.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex gap-5 py-8">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-wash)] text-[var(--brand-deep)]">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 max-w-md text-body leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="border-y border-border bg-card py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="como-funciona"
          title="Del CV a la postulación en tres pasos"
          subtitle="Sin formularios largos. Tu CV y la oferta, nada más."
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(({ title, desc, mock }, i) => (
            <li key={title}>
              <div className="tile-wash flex items-center justify-center rounded-[1.75rem] border border-border px-6 py-8 md:aspect-[4/3] md:py-6">
                {mock}
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                <span className="text-primary">{i + 1}.</span> {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function UploadMock() {
  return (
    <div className="w-full max-w-[16rem] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-md)]">
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-primary/40 bg-[var(--brand-wash)]/50 px-3 py-5 text-center">
        <FileUp className="size-5 text-primary" aria-hidden />
        <p className="text-xs font-medium">Arrastra tu CV aquí</p>
        <p className="text-2xs text-muted-foreground">PDF o Word · máx. 5 MB</p>
      </div>
      <p className="mt-3 flex items-center gap-2 rounded-lg bg-muted/70 px-2.5 py-2 text-xs">
        <FileText className="size-3.5 text-muted-foreground" aria-hidden />
        cv-maria-torres.pdf
      </p>
    </div>
  )
}

function OfferMock() {
  return (
    <div className="w-full max-w-[16rem] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-md)]">
      <p className="text-2xs font-medium text-muted-foreground">
        Descripción del puesto
      </p>
      <p className="mt-2 rounded-xl border border-border bg-background px-3 py-2.5 text-xs leading-relaxed">
        Buscamos Frontend Developer con 3+ años en React y TypeScript.
        Indispensable: testing con Jest e inglés intermedio. Deseable: AWS…
      </p>
    </div>
  )
}

function ResultMock() {
  return (
    <div className="w-full max-w-[16rem] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-md)]">
      <div className="flex items-baseline justify-between">
        <p className="text-2xs font-medium text-muted-foreground">Tu match</p>
        <p className="font-display text-3xl font-semibold tabular-nums">
          {SAMPLE_SCORE}
        </p>
      </div>
      <ScoreBar className="mt-2" />
      <div className="mt-3 flex flex-wrap gap-1.5">
        <StatusChip status="cumple" />
        <StatusChip status="parcial" />
        <StatusChip status="sin_evidencia" />
      </div>
    </div>
  )
}

function Pricing() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="precios"
          title="Paga una vez. Usa tus créditos cuando quieras."
          subtitle="1 crédito = 1 análisis o 1 CV adaptado. Sin suscripción, y si la IA falla, el crédito vuelve."
        />
        <div className="mt-14">
          <PricingCards />
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-caption text-muted-foreground">
          <ShieldCheck className="size-4" aria-hidden />
          Pago seguro con Stripe · Precios en soles (PEN)
        </p>
      </Container>
    </section>
  )
}

function Faq() {
  return (
    <section className="border-y border-border bg-card py-24 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            align="left"
            id="faq"
            title="Preguntas frecuentes"
            subtitle="Lo que necesitas saber antes de analizar tu primer CV."
          />
        </div>
        <section aria-labelledby="faq">
          <FaqList items={FAQS} />
        </section>
      </Container>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-[linear-gradient(180deg,oklch(0.985_0.010_142),oklch(0.945_0.040_142))] px-6 pt-20 pb-44 text-center sm:pt-24 sm:pb-52">
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-[1.08] font-semibold tracking-[-0.035em] sm:text-display-sm">
            Postula con un CV que sí responde a la oferta
          </h2>
          <p className="mx-auto mt-4 max-w-md text-body leading-relaxed text-muted-foreground">
            Crea tu cuenta y usa tus 5 créditos gratis. Sin tarjeta.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryCta />
            <Button asChild size="cta" variant="outline" className="bg-card">
              <SectionLink href="#precios">Ver precios</SectionLink>
            </Button>
          </div>
          <Hills />
        </div>
      </Container>
    </section>
  )
}

function Hills() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 220"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full sm:h-48"
    >
      <path
        d="M0 120 C 180 60 320 70 480 110 S 820 170 1000 100 S 1150 60 1200 80 V220 H0Z"
        fill="oklch(0.900 0.070 142)"
      />
      <path
        d="M0 160 C 200 110 380 130 560 160 S 900 200 1080 140 S 1180 120 1200 130 V220 H0Z"
        fill="oklch(0.820 0.120 142)"
      />
      <path
        d="M0 200 C 240 160 420 180 640 196 S 980 210 1200 170 V220 H0Z"
        fill="oklch(0.680 0.170 142)"
      />
    </svg>
  )
}
