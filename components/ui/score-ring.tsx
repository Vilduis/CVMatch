"use client"

import { useEffect, useRef } from "react"
import { LEVEL_META, scoreLevel } from "@/lib/score"

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

interface ScoreRingProps {
  score: number
  size?: number
  strokeWidth?: number
}

export function ScoreRing({
  score,
  size = 160,
  strokeWidth = 6,
}: ScoreRingProps) {
  const circleRef = useRef<SVGCircleElement>(null)
  const stroke = LEVEL_META[scoreLevel(score)].color
  const targetOffset = CIRCUMFERENCE * (1 - score / 100)

  useEffect(() => {
    const circle = circleRef.current
    if (!circle) return
    circle.style.strokeDashoffset = String(CIRCUMFERENCE)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        circle.style.transition =
          "stroke-dashoffset 800ms cubic-bezier(0.16, 1, 0.30, 1)"
        circle.style.strokeDashoffset = String(targetOffset)
      })
    })
  }, [targetOffset])

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        className="-rotate-90"
        width={size}
        height={size}
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted"
        />
        <circle
          ref={circleRef}
          cx="60"
          cy="60"
          r={RADIUS}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-display text-5xl leading-none font-semibold tracking-[-0.04em] tabular-nums"
          style={{ color: stroke }}
        >
          {score}
        </span>
        <span className="mt-1 text-xs text-muted-foreground">de 100</span>
      </div>
    </div>
  )
}
