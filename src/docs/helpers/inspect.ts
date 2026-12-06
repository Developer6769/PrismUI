import { unique } from "./unique";

/** Facts read straight from the example code, so the docs cannot drift from it. */
export function inspect(code: string) {
  return {
    usesState: /useState\(/.test(code),
    roles: unique([...code.matchAll(/role="([\w-]+)"/g)].map((m) => m[1])),
    aria: unique([...code.matchAll(/\b(aria-[\w-]+)=/g)].map((m) => m[1])),
    accents: unique([...code.matchAll(/\b(?:bg|text|border|ring|from|to)-(violet|indigo|sky|emerald|rose|amber|orange|pink)-\d{2,3}/g)].map((m) => m[1])),
    elements: unique([...code.matchAll(/<(button|input|textarea|select|form|details|dialog|nav|table|svg|img|a)\b/g)].map((m) => m[1])),
  };
}
