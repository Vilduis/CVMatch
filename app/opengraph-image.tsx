import { ImageResponse } from "next/og"
import { SITE_TITLE } from "@/lib/site"

export const alt = SITE_TITLE
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const LOGO = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#3ca633"/><clipPath id="a"><circle cx="12.6" cy="16" r="6.6"/></clipPath><circle cx="19.4" cy="16" r="6.6" fill="#fff" clip-path="url(#a)"/><circle cx="12.6" cy="16" r="6.6" fill="none" stroke="#fff" stroke-width="2"/><circle cx="19.4" cy="16" r="6.6" fill="none" stroke="#fff" stroke-width="2"/></svg>'
)}`

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        color: "#132019",
        background:
          "radial-gradient(70% 90% at 90% 0%, #d7f2cf 0%, rgba(215,242,207,0) 70%), #f8fbf7",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} width={64} height={64} alt="" />
        <span style={{ fontSize: 40, fontWeight: 700 }}>CVMatch</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <span
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          Descubre tu match antes de postular
        </span>
        <span style={{ fontSize: 32, color: "#4a5a52" }}>
          Tu CV contra la oferta, requisito por requisito.
        </span>
      </div>
    </div>,
    size
  )
}
