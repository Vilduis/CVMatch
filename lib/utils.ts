import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Los tamaños propios de @theme deben registrarse como font-size;
// si no, twMerge los toma por colores y descarta el color del texto
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "micro",
        "2xs",
        "caption",
        "body",
        "title",
        "cv-name",
        "stat",
        "page",
        "headline",
        "display-sm",
        "display",
        "score",
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
