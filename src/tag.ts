const voidTags = new Set(["br", "hr", "img", "input", "link", "meta"]);

export function escapeHtml(value: unknown) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export default class Tag {
  constructor(
    private name: string,
    private attributes: Record<string, unknown> = {},
    private content = "",
  ) {}

  toString() {
    const attrs = Object.entries(this.attributes)
      .map(([key, value]) => ` ${key}="${escapeHtml(value)}"`)
      .join("");
    const start = `<${this.name}${attrs}>`;
    return voidTags.has(this.name) ? start : `${start}${this.content}</${this.name}>`;
  }
}
