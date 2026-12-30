/**
 * Serialises a graph safely for injection into a script block.
 *
 * This file stays free of the claims and company registers. The engineering
 * page's client components import the shared UI, and that UI only needs this
 * function. Importing it from schema.ts pulled the registers into the browser.
 */
export function jsonLd(data: unknown): string {
  // A withheld graph serialises to nothing at all. JSON.stringify(null)
  // returns the string "null", which would put a literal null inside a
  // structured-data block. Builders that decline to assert something return
  // null for exactly this reason.
  if (data === null || data === undefined) return '';

  // Escaping `<` prevents a nested closing script tag in any string field
  // from terminating the block early.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
