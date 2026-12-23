/** Where shadow roots are attached when rendering a form */
export type ShadowConfig = {
  /** wrap the whole form in a shadow root */
  form: boolean;
  /** wrap each field and the submit button in their own shadow root */
  fields: boolean;
  closed: boolean;
  /** define & attach components `SHADOW_LATE_MS` after mount */
  late: boolean;
};

export const SHADOW_LATE_MS = 1_500;

/** `shadow` search param values */
const ShadowModes = new Map<string, ShadowConfig & { label: string; hint: string }>([
  ["form", { label: "Form", hint: "whole form, open root", form: true, fields: false, closed: false, late: false }],
  ["fields", { label: "Fields", hint: "one open root per field", form: false, fields: true, closed: false, late: false }],
  ["closed", { label: "Closed", hint: "one closed root per field", form: false, fields: true, closed: true, late: false }],
  ["hard", { label: "Hard", hint: "nested, closed, attached late", form: true, fields: true, closed: true, late: true }],
]);

export const ShadowOptions = [
  { label: "Off", hint: "plain page", value: "" },
  ...Array.from(ShadowModes, ([value, { label, hint }]) => ({
    label,
    hint,
    value,
  })),
];

export const parseShadow = (value: string): ShadowConfig | null =>
  ShadowModes.get(value) ?? null;
