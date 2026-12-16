export const CV_MAX_MB = 10
export const CV_MAX_BYTES = CV_MAX_MB * 1024 * 1024
export const JD_MAX = 6000

export const CV_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]

export function isSupportedCv(file: { name: string; type: string }) {
  const name = file.name.toLowerCase()
  return (
    CV_MIME_TYPES.includes(file.type) ||
    name.endsWith(".pdf") ||
    name.endsWith(".docx")
  )
}
