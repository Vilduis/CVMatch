"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowRight,
  CircleAlert,
  Coins,
  FileText,
  Loader2,
  UploadCloud,
  X,
} from "lucide-react"
import { toast } from "sonner"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CV_MAX_BYTES, CV_MAX_MB, isSupportedCv, JD_MAX } from "@/lib/limits"
import { cn } from "@/lib/utils"

interface AnalizarFormProps {
  credits: number
}

const ACCEPT =
  ".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
const JD_RECOMMENDED = 200

export default function AnalizarForm({ credits }: AnalizarFormProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [file, setFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  function handleFile(f: File | undefined | null) {
    if (!f) return
    if (!isSupportedCv(f)) {
      toast.error("Solo se aceptan archivos PDF o Word (.docx)")
      return
    }
    if (f.size > CV_MAX_BYTES) {
      toast.error(`El archivo supera ${CV_MAX_MB} MB`)
      return
    }
    setFile(f)
  }

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return void toast.error("Sube tu CV en PDF o Word")
    if (!jobDescription.trim())
      return void toast.error("Pega la descripción del puesto")

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append("cv", file)
      formData.append("jobDescription", jobDescription)

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? "Error al analizar")

      router.push(`/dashboard/resultado/${data.id}`)
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Ocurrió un error inesperado"
      )
      setLoading(false)
    }
  }

  if (credits <= 0) {
    return <NoCreditsEmpty />
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-stretch">
        <Dropzone
          file={file}
          isDragging={isDragging}
          loading={loading}
          inputRef={inputRef}
          onPickClick={() => inputRef.current?.click()}
          onFileChange={(f) => handleFile(f)}
          onClear={() => setFile(null)}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        />
        <JobDescriptionField
          value={jobDescription}
          onChange={setJobDescription}
          disabled={loading}
        />
      </div>

      <SubmitRow
        loading={loading}
        disabled={!file || !jobDescription.trim()}
        creditsLine={`${credits} crédito${credits !== 1 ? "s" : ""} disponible${credits !== 1 ? "s" : ""}`}
      />
    </form>
  )
}

function Dropzone({
  file,
  isDragging,
  loading,
  inputRef,
  onPickClick,
  onFileChange,
  onClear,
  onDragOver,
  onDragLeave,
  onDrop,
}: {
  file: File | null
  isDragging: boolean
  loading: boolean
  inputRef: React.RefObject<HTMLInputElement | null>
  onPickClick: () => void
  onFileChange: (f: File | undefined | null) => void
  onClear: () => void
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent) => void
}) {
  return (
    <FieldShell
      label="Tu CV"
      step={1}
      help={`PDF o Word (.docx) · Máx. ${CV_MAX_MB} MB. Solo guardamos el texto.`}
    >
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={cn(
          "relative flex min-h-[180px] flex-1 flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition-colors sm:min-h-[260px]",
          isDragging && "border-[var(--brand-leaf)] bg-[var(--brand-wash)]",
          file && "border-solid border-border",
          loading && "pointer-events-none opacity-70"
        )}
      >
        {file ? (
          <FilePreview file={file} onClear={onClear} />
        ) : (
          <EmptyDropzone isDragging={isDragging} onPickClick={onPickClick} />
        )}

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          onChange={(e) => onFileChange(e.target.files?.[0])}
        />
      </div>
    </FieldShell>
  )
}

function EmptyDropzone({
  isDragging,
  onPickClick,
}: {
  isDragging: boolean
  onPickClick: () => void
}) {
  return (
    <>
      <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--brand-wash)] text-[var(--brand-deep)]">
        <UploadCloud className="size-5" strokeWidth={1.75} aria-hidden />
      </div>
      <div className="flex flex-col gap-0.5">
        <p className="text-body font-medium">
          {isDragging ? "Suelta tu CV aquí" : "Arrastra tu CV aquí"}
        </p>
        <p className="text-sm text-muted-foreground">
          o{" "}
          <button
            type="button"
            onClick={onPickClick}
            className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
          >
            selecciónalo desde tu equipo
          </button>
        </p>
      </div>
    </>
  )
}

function FilePreview({ file, onClear }: { file: File; onClear: () => void }) {
  const ext = file.name.toLowerCase().endsWith(".pdf") ? "PDF" : "DOCX"
  const size = formatBytes(file.size)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <div className="relative flex w-full items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 text-left shadow-[var(--shadow-sm)]">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-wash)] text-2xs font-semibold text-[var(--brand-deep)]">
          {ext}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{file.name}</p>
          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
            {size}
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="Quitar archivo"
          className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <X className="size-3.5" />
        </button>
      </div>
      <p className="inline-flex items-center gap-1.5 text-caption text-[var(--brand-deep)]">
        <FileText className="size-3.5" aria-hidden />
        Listo para analizar
      </p>
    </div>
  )
}

function JobDescriptionField({
  value,
  onChange,
  disabled,
}: {
  value: string
  onChange: (v: string) => void
  disabled: boolean
}) {
  const tooShort = value.length > 0 && value.length < JD_RECOMMENDED
  return (
    <FieldShell
      label="La oferta"
      step={2}
      help={`Pega los requisitos completos, no solo el título. Recomendado: ${JD_RECOMMENDED}+ caracteres.`}
    >
      <div className="relative">
        <Textarea
          placeholder="Pega la descripción del puesto: requisitos, responsabilidades, habilidades técnicas, idiomas, años de experiencia, beneficios… Cuanto más completo, mejor el análisis."
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, JD_MAX))}
          disabled={disabled}
          aria-label="Descripción del puesto"
          className="max-h-[320px] min-h-[200px] resize-none overflow-y-auto rounded-2xl bg-background pb-9 text-sm leading-relaxed sm:min-h-[260px]"
        />
        <div className="pointer-events-none absolute right-3.5 bottom-3 flex items-center gap-2 text-xs text-muted-foreground">
          {tooShort && (
            <span className="inline-flex items-center gap-1 text-[var(--warning)]">
              <CircleAlert className="size-3" />
              Muy corto
            </span>
          )}
          <span className="tabular-nums">
            {value.length}
            <span className="text-muted-foreground/70">/{JD_MAX}</span>
          </span>
        </div>
      </div>
    </FieldShell>
  )
}

function FieldShell({
  step,
  label,
  help,
  children,
}: {
  step: number
  label: string
  help: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4 shadow-[var(--shadow-sm)] sm:p-5">
      <h2 className="font-display text-title font-semibold tracking-tight">
        {step}. {label}
      </h2>
      {children}
      <p className="text-caption leading-relaxed text-muted-foreground">
        {help}
      </p>
    </div>
  )
}

function SubmitRow({
  loading,
  disabled,
  creditsLine,
}: {
  loading: boolean
  disabled: boolean
  creditsLine: string
}) {
  return (
    <div className="flex flex-col gap-3">
      {loading && <IndeterminateBar />}
      <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {loading ? (
            <LoadingHint />
          ) : (
            <>
              Cuesta <span className="text-foreground">1 crédito</span> ·{" "}
              {creditsLine}
            </>
          )}
        </p>
        <Button
          type="submit"
          size="cta"
          disabled={loading || disabled}
          className="sm:min-w-[200px]"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Analizando…
            </>
          ) : (
            <>
              Analizar mi CV
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

function IndeterminateBar() {
  return (
    <div className="relative h-1 w-full overflow-hidden rounded-full bg-muted">
      <span className="absolute inset-y-0 left-0 w-full origin-left animate-[indeterminate_1.4s_ease-in-out_infinite] bg-[var(--brand-leaf)]" />
    </div>
  )
}

function LoadingHint() {
  const phrases = [
    "Extrayendo texto del CV…",
    "Comparando contra el puesto…",
    "Identificando fortalezas y brechas…",
    "Generando sugerencias…",
  ]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % phrases.length)
    }, 2200)
    return () => clearInterval(t)
  }, [phrases.length])

  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
      <span className="size-1.5 animate-pulse rounded-full bg-[var(--brand-leaf)]" />
      {phrases[index]}
    </span>
  )
}

function NoCreditsEmpty() {
  return (
    <EmptyState
      icon={Coins}
      title="Te quedaste sin créditos"
      description="Recarga un paquete para seguir analizando ofertas. Pago único y los créditos no vencen."
      action={
        <div className="flex flex-col items-center gap-2 sm:flex-row">
          <Button asChild size="cta">
            <Link href="/dashboard/creditos">
              Recargar créditos
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
          <Button asChild size="cta" variant="ghost">
            <Link href="/dashboard/historial">Ver mis análisis</Link>
          </Button>
        </div>
      }
    />
  )
}

function formatBytes(b: number) {
  if (b < 1024) return `${b} B`
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`
  return `${(b / (1024 * 1024)).toFixed(1)} MB`
}
