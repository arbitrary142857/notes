/** Escapes text for an HTML text node, where quotes need no escaping. */
export function escapeText(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** Escapes text for HTML anywhere, attribute values included. */
export function escapeHtml(text: string): string {
  return escapeText(text).replaceAll('"', "&quot;");
}

/** Escapes text for XML (the sitemap), where apostrophes are escaped too. */
export function escapeXml(text: string): string {
  return escapeHtml(text).replaceAll("'", "&apos;");
}
