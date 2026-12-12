// Equivalencias entre etiquetas del blog: [español, inglés].
// Sirve para enlazar cada página de etiqueta con la misma en el otro idioma.
// Al añadir una etiqueta nueva que exista en los dos idiomas, añade aquí su pareja.
const TAG_PAIRS: [string, string][] = [
  ["IA", "AI"],
  ["Emociones", "Emotions"],
  ["Empatía Sintética", "Synthetic Empathy"],
  ["Ética", "Ethics"],
  ["Filosofía", "Philosophy"],
  ["Unión Europea", "European Union"],
  ["Mitología", "Mythology"],
  ["LLM", "LLM"],
  ["Legal", "Legal"],
];

// Devuelve la etiqueta equivalente en el idioma `to`, o undefined si no tiene pareja.
export function translateTag(tag: string, to: "es" | "en"): string | undefined {
  const pair = TAG_PAIRS.find(([es, en]) => (to === "en" ? es : en) === tag);
  return pair?.[to === "en" ? 1 : 0];
}
