import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getFormattedImageUrl(url?: string): string | null {
  if (!url || typeof url !== 'string') return null

  // Ruta absoluta externa
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }

  // Ruta relativa de Strapi (ej: "/uploads/...")
  if (url.startsWith('/uploads')) {
    const baseApi = process.env.NEXT_PUBLIC_STRAPI_URL ?? ''
    return `${baseApi}${url}`
  }

  // Ruta local (carpeta public)
  if (url.startsWith('/')) {
    return url
  }

return null //

}