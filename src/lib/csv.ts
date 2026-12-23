/** One CSV cell from public input: spreadsheet formulas are neutralised, then the value is quoted. */
export function csvCell(v: unknown) {
  const s = String(v ?? "");
  const safe = /^[=@\t\r]|^[+-](?![\d\s(])/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}
