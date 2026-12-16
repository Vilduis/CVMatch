import mammoth from "mammoth"
import { PDFParse } from "pdf-parse"

export async function parseCv(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer())

  if (file.type === "application/pdf") {
    const parser = new PDFParse({ data: buffer })
    try {
      const result = await parser.getText({ pageJoiner: "" })
      return result.text.trim()
    } finally {
      await parser.destroy()
    }
  }

  if (
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    file.name.endsWith(".docx")
  ) {
    const result = await mammoth.extractRawText({ buffer })
    return result.value.trim()
  }

  throw new Error("Formato no soportado. Sube un PDF o archivo Word (.docx)")
}
