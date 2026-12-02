export function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function cleanSummary(text) {
  return text
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}
