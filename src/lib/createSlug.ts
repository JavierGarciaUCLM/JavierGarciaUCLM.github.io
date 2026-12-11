import { GENERATE_SLUG_FROM_TITLE } from '../config'

// Slug antiguo: eliminaba las letras con tilde en vez de convertirlas ("tecnológico" -> "tecnolgico").
// Se conserva solo para seguir generando redirecciones desde las URLs que ya estaban publicadas.
export function legacySlugFromTitle(title: string) {
  return title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/^-+|-+$/g, '')
}

export function slugFromTitle(title: string) {
  return title
    .trim()
    .toLowerCase()
    .normalize('NFD')                  // "ó" -> "o" + tilde combinable
    .replace(/[\u0300-\u036f]/g, '')   // quita las tildes y diéresis (ñ -> n)
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default function (title: string, staticSlug: string, customSlug?: string) {
  if (customSlug) return customSlug;
  return !GENERATE_SLUG_FROM_TITLE ? staticSlug : slugFromTitle(title);
}
