export function normalizeHexColor(value: string) {
  const hex = value.trim().startsWith("#") ? value.trim() : `#${value.trim()}`;
  return /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(hex) ? hex.toLowerCase() : null;
}
