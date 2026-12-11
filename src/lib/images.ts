import type { ImageMetadata } from "astro";

// Las imágenes viven en src/assets/img para que Astro las optimice (webp + srcset).
// Se siguen referenciando por su ruta de siempre ("/mapa-wine.png", "/Blog/Caverna.png"),
// que es la ruta relativa a src/assets/img.
const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/img/**/*.{png,jpg,jpeg,webp}",
  { eager: true }
);

const byPath = new Map<string, ImageMetadata>(
  Object.entries(modules).map(([file, mod]) => [file.replace("../assets/img", ""), mod.default])
);

// Devuelve la imagen optimizable, o undefined si la ruta apunta a public/ o a una URL externa.
export function resolveImage(path?: string): ImageMetadata | undefined {
  return path ? byPath.get(path) : undefined;
}
