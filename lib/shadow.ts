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

/** Cases which cannot be expressed as a form definition */
export const ShadowCases = [
  {
    name: "sibling-forms",
    icon: "👯",
    title: "Login sibling roots",
    description: "Unrelated login and newsletter forms in two sibling roots.",
  },
  {
    name: "nested-roots",
    icon: "🪆",
    title: "Login nested roots",
    description: "Login form four roots deep, labels and inputs in different roots.",
  },
  {
    name: "text-roots",
    icon: "🔤",
    title: "Text in roots",
    description: "Heading, labels and button text only exist in shadow roots.",
  },
  {
    name: "empty-roots",
    icon: "🐌",
    title: "Login empty roots",
    description: "2,000 offscreen closed roots without any field, next to a login form.",
  },
  {
    name: "plain-host",
    icon: "📦",
    title: "Login plain host",
    description: "Login form in a closed root attached to a plain div.",
  },
  {
    name: "declarative-slots",
    icon: "📜",
    title: "Login declarative root",
    description: "Declarative shadow form with slotted light DOM fields.",
  },
  {
    name: "steps",
    icon: "🚦",
    title: "Login steps in a root",
    description: "Login steps swapped inside the same closed root.",
  },
] as const;

export type ShadowCaseName = (typeof ShadowCases)[number]["name"];
