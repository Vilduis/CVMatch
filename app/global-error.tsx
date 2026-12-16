"use client"

// Reemplaza al layout raíz cuando este falla: no carga globals.css ni las fuentes
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: 24,
          fontFamily: "system-ui, sans-serif",
          background: "#f8fbf7",
          color: "#132019",
          textAlign: "center",
        }}
      >
        <title>Error — CVMatch</title>
        <div style={{ maxWidth: 420 }}>
          <h1 style={{ fontSize: 28, margin: 0 }}>Algo salió mal</h1>
          <p style={{ color: "#4a5a52", lineHeight: 1.6 }}>
            No pudimos cargar CVMatch. Vuelve a intentarlo en unos segundos.
          </p>
          <button
            onClick={() => retry()}
            style={{
              marginTop: 16,
              height: 44,
              padding: "0 20px",
              border: 0,
              borderRadius: 999,
              background: "#132019",
              color: "#fff",
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Reintentar
          </button>
        </div>
      </body>
    </html>
  )
}
