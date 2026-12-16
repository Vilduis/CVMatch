"use client"

import { useTransition } from "react"
import Link from "next/link"
import { ChevronRight, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { formatShortDate, jobSnippet } from "@/lib/format"
import { LEVEL_META, scoreLevel } from "@/lib/score"
import { deleteAnalysis } from "./actions"

type AnalisisRowData = {
  id: string
  matchScore: number
  jobSummary: string
  createdAt: Date
}

export function AnalisisRow({ analysis }: { analysis: AnalisisRowData }) {
  const [pending, startTransition] = useTransition()
  const { color, label } = LEVEL_META[scoreLevel(analysis.matchScore)]
  const href = `/dashboard/resultado/${analysis.id}`

  return (
    <li className="group relative flex items-center gap-4 border-t border-border px-4 py-4 transition-colors first:border-t-0 hover:bg-muted/50 sm:px-6">
      <div className="flex w-14 shrink-0 flex-col items-center">
        <span
          className="font-display text-stat leading-none font-semibold tracking-[-0.03em] tabular-nums"
          style={{ color }}
        >
          {analysis.matchScore}
        </span>
        <span className="mt-1 text-xs text-muted-foreground">{label}</span>
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={href}
          className="line-clamp-2 text-body leading-snug outline-none after:absolute after:inset-0 focus-visible:underline sm:line-clamp-1"
        >
          {jobSnippet(analysis.jobSummary, 140)}
        </Link>
        <p className="mt-1 text-caption text-muted-foreground tabular-nums">
          {formatShortDate(analysis.createdAt)}
        </p>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-1">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={pending}
              aria-label="Eliminar análisis"
              className="text-muted-foreground opacity-100 transition-opacity hover:text-destructive data-[state=open]:opacity-100 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100"
            >
              <Trash2 className="size-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Eliminar este análisis?</AlertDialogTitle>
              <AlertDialogDescription>
                Se borrará de tu historial junto con su CV adaptado, si lo
                tiene. No se puede deshacer.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={() =>
                  startTransition(() => deleteAnalysis(analysis.id))
                }
                className="bg-destructive text-white hover:bg-destructive/90"
              >
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <ChevronRight
          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </div>
    </li>
  )
}
