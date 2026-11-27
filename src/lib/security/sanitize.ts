/**
 * Keep user-provided text as text. Components must never render this data using
 * set:html/dangerouslySetInnerHTML unless a separately audited sanitizer is added.
 */
export function normalisePlainText(value: string): string {
  return value.replace(/\r\n?/g, '\n').trim();
}
