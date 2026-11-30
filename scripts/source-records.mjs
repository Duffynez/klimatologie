// Source cards are flat object literals whose first field is the stable ID.
// Match quoted field values as a whole, including braces and escaped quotes.
export function sourceRecordMatches(text) {
  return text.matchAll(/^[ \t]*\{\s*id:\s*"([^"]+)"(?:[^"{}]|"(?:\\.|[^"\\])*")*\}/gm);
}
