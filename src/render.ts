import type { Field } from "./index.js";
import Tag, { escapeHtml } from "./tag.js";

function renderField(field: Field) {
  const { type, value } = field;
  if (type === "submit") {
    return new Tag("input", { type, value }).toString();
  }

  const { name, options } = field;
  const { label = name.charAt(0).toUpperCase() + name.slice(1), labelHtml, ...attrs } = options;
  const caption = new Tag("label", { for: name, ...labelHtml }, escapeHtml(label));
  const input =
    type === "textarea"
      ? new Tag("textarea", { cols: 20, rows: 40, name, ...attrs }, escapeHtml(value))
      : new Tag("input", { name, type, value, ...attrs });

  return `${caption}${input}`;
}

export default function render(attributes: { action: string; method: string }, fields: Field[]) {
  return new Tag("form", attributes, fields.map(renderField).join("")).toString();
}
