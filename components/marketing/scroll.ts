"use client"

import { useEffect, useState } from "react"

function samePageTarget(href: string) {
  const [path, hash] = href.split("#")
  if (!hash || (path && path !== window.location.pathname)) return null
  return document.getElementById(hash)
}

export function isSamePageHash(href: string) {
  return samePageTarget(href) !== null
}

// Devuelve false si el destino no está en la página actual
export function scrollToHash(href: string) {
  const target = samePageTarget(href)
  if (!target) return false
  const hash = target.id
  const smooth = window.matchMedia(
    "(prefers-reduced-motion: no-preference)"
  ).matches
  target.scrollIntoView({
    behavior: smooth ? "smooth" : "auto",
    block: "start",
  })
  history.replaceState(null, "", `#${hash}`)
  return true
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(",")

  useEffect(() => {
    // El id está en el título; se observa la sección que lo contiene
    const targets = key.split(",").flatMap((id) => {
      const section = document.getElementById(id)?.closest("section")
      return section ? [{ id, section }] : []
    })
    if (targets.length === 0) return

    const visible = new Map<Element, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target, e.isIntersecting)
        setActive(targets.find((t) => visible.get(t.section))?.id ?? null)
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    targets.forEach((t) => observer.observe(t.section))
    return () => observer.disconnect()
  }, [key])

  return active
}
