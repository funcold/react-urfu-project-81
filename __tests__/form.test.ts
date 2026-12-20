import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import HexletCode from "../src/index.js";

const template = { name: "rob", job: "hexlet", gender: "m" };

function fixture(name: string) {
  return readFileSync(`__fixtures__/${name}.html`, "utf8").trim().replace(/>\s+</g, "><");
}

test("empty form", () => {
  expect(HexletCode.formFor(template, {}, () => {})).toBe('<form action="#" method="post"></form>');
});

test("default fields and submit", () => {
  const form = HexletCode.formFor(template, {}, (f) => {
    f.input("name");
    f.input("job", { as: "textarea" });
    f.submit();
  });
  expect(form).toBe(fixture("form"));
});

test("custom attributes and submit", () => {
  const form = HexletCode.formFor(template, { url: "/users", method: "get" }, (f) => {
    f.input("name", { class: "user-input" });
    f.input("job", {
      as: "textarea",
      rows: 50,
      cols: 30,
      label: "Profession",
      labelHtml: { class: "label-lg" },
    });
    f.submit("Wow");
  });
  expect(form).toBe(fixture("custom"));
});

test("label options stay on the label", () => {
  const form = HexletCode.formFor(template, { url: "/users" }, (f) => {
    f.input("job", { label: "Profession", labelHtml: { class: "label-lg" } });
  });
  expect(form).toBe(
    '<form action="/users" method="post"><label for="job" class="label-lg">Profession</label>' +
      '<input name="job" type="text" value="hexlet"></form>',
  );
});

test("missing field", () => {
  expect(() => HexletCode.formFor(template, {}, (f) => f.input("age"))).toThrow(
    "Field 'age' does not exist in the template.",
  );
});

test("empty values and HTML characters", () => {
  const form = HexletCode.formFor({ name: "", job: "<a&b>" }, {}, (f) => {
    f.input("name");
    f.input("job", { as: "textarea" });
  });
  expect(form).toContain('<input name="name" type="text" value="">');
  expect(form).toContain(">&lt;a&amp;b&gt;</textarea>");
});
