"use client"

import type { ComponentProps } from "react"
import Link from "next/link"
import { scrollToHash } from "./scroll"

export function SectionLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented && scrollToHash(href)) e.preventDefault()
      }}
      {...props}
    />
  )
}
