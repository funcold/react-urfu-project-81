import render from "./render.js";

type InputOptions = {
  as?: "text" | "textarea";
  label?: string;
  labelHtml?: Record<string, string | number>;
  [key: string]: unknown;
};

type FormBuilder = {
  input(name: string, options?: InputOptions): void;
  submit(value?: string): void;
};

export type Field =
  | { type: "text" | "textarea"; name: string; value: unknown; options: InputOptions }
  | { type: "submit"; value: string };

export default class HexletCode {
  static formFor(
    template: Record<string, unknown>,
    { url = "#", method = "post" }: { url?: string; method?: string },
    build: (form: FormBuilder) => void,
  ) {
    let fields: Field[] = [];
    build({
      input(name, { as = "text", ...options } = {}) {
        if (!Object.hasOwn(template, name)) {
          throw new Error(`Field '${name}' does not exist in the template.`);
        }
        fields = [...fields, { type: as, name, value: template[name], options }];
      },
      submit(value = "Save") {
        fields = [...fields, { type: "submit", value }];
      },
    });
    return render({ action: url, method }, fields);
  }
}
