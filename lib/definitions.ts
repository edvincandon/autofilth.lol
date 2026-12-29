import { HTMLAttributes } from "react";

export type FormMode =
  | "form_submit:action"
  | "form_submit:ajax"
  | "dynamic:ajax";
export type ResponseStatus = 200 | 400 | 401 | 403 | 422 | 500;

export const ResponseStatuses: { label: string; value: ResponseStatus }[] = [
  { label: "OK", value: 200 },
  { label: "Bad Request", value: 400 },
  { label: "Unauthorized", value: 401 },
  { label: "Forbidden", value: 403 },
  { label: "Unprocessable entity", value: 422 },
  { label: "Internal server error", value: 500 },
];

/** The response status asked by a test, 200 if it is not one of the options */
export const parseStatus = (value: unknown): ResponseStatus =>
  ResponseStatuses.find((status) => String(status.value) === value)?.value ??
  200;

export type FormFieldDefinition =
  | {
      id: string;
      label: string;
      type: "text" | "email" | "password" | "number";
      autocomplete?: string;
      required?: boolean;
      inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
      autoFocus?: boolean;
    }
  | {
      id: string;
      type: "select";
      options: { value: string; label: string }[];
      label: string;
      required?: boolean;
      autocomplete?: string;
      autoFocus?: boolean;
    };

export type FormSectionSeparator = {
  label: string;
  type: "separator";
};

export type FormFrameDefinition = {
  id: string;
  frame: FrameName;
  type: "frame";
  height: number;
};

export type FormGroup = "Login" | "Register" | "Password" | "Identity & payment";

export type FormDefinition = {
  /** in the URL: `/form/[slug]` */
  slug: string;
  /** `id` attribute of the form, password managers may use it as a hint */
  id: string;
  /** link on the home page, only for the first step of a form */
  home?: { group: FormGroup; icon: string };
  name: string;
  description: string;
  submitText: string;
  errorText: string;
  okText?: string;
  fields: (FormFieldDefinition | FormSectionSeparator | FormFrameDefinition)[];
  /** slug of the next step */
  next?: string;
};

const UsernameField: FormFieldDefinition = {
  id: "username",
  type: "text",
  label: "Username",
  autocomplete: "username",
  required: true,
};

const EmailField: FormFieldDefinition = {
  id: "email",
  type: "email",
  label: "Email",
  autocomplete: "email",
  required: true,
};

const CurrentPasswordField: FormFieldDefinition = {
  id: "password",
  type: "password",
  label: "Password",
  autocomplete: "current-password",
  required: true,
};

const NewPasswordField: FormFieldDefinition = {
  id: "password",
  type: "password",
  label: "Password",
  autocomplete: "new-password",
  required: true,
};

const ConfirmPasswordField: FormFieldDefinition = {
  id: "password-2",
  type: "password",
  label: "Confirm password",
  autocomplete: "new-password",
  required: true,
};

const OTPField: FormFieldDefinition = {
  id: "totp",
  label: "OTP Code",
  type: "text",
  autocomplete: "one-time-code",
  required: true,
};

const CCName: FormFieldDefinition = {
  id: "cc-name",
  type: "text",
  label: "Name on card",
  autocomplete: "cc-name",
  required: true,
  inputMode: "text",
};

const CCNumberField: FormFieldDefinition = {
  id: "cc-number",
  type: "text",
  label: "Card number",
  autocomplete: "cc-number",
  required: true,
  inputMode: "numeric",
};

const CCSecurityField: FormFieldDefinition = {
  id: "cc-cvv",
  type: "text",
  label: "Security Code",
  autocomplete: "cc-csc",
  required: true,
  inputMode: "numeric",
};

const CCExpField: FormFieldDefinition = {
  id: "cc-exp",
  type: "text",
  label: "Expiration (mm/yy)",
  autocomplete: "cc-exp",
  required: true,
};

const CCExpMonthSelectField: FormFieldDefinition = {
  id: "cc-exp-month",
  type: "select",
  options: [
    { value: "", label: "Select month" },
    { value: "01", label: "january" },
    { value: "02", label: "february" },
    { value: "03", label: "march" },
    { value: "04", label: "april" },
    { value: "05", label: "may" },
    { value: "06", label: "june" },
    { value: "07", label: "july" },
    { value: "08", label: "august" },
    { value: "09", label: "september" },
    { value: "10", label: "october" },
    { value: "11", label: "november" },
    { value: "12", label: "december" },
  ],
  label: "Expiration month",
  autocomplete: "cc-exp-month",
  required: true,
};

const CCExpYearSelectField: FormFieldDefinition = {
  id: "cc-exp-year",
  type: "select",
  options: [
    { value: "", label: "Select year" },
    ...Array.from({ length: 10 }, (_, i) => {
      const value = String(new Date().getFullYear() + i);
      return { value, label: value };
    }),
  ],
  label: "Expiration year",
  autocomplete: "cc-exp-year",
  required: true,
};

const IdentitySection: FormFieldDefinition[] = [
  {
    id: "firstname",
    label: "First name",
    type: "text",
    autocomplete: "given-name",
  },
  {
    id: "middlename",
    label: "Middle name",
    type: "text",
    autocomplete: "additional-name",
  },
  {
    id: "lastname",
    label: "Last name",
    type: "text",
    autocomplete: "family-name",
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    autocomplete: "email",
  },
  {
    id: "phone",
    label: "Phone number",
    type: "text",
    autocomplete: "tel",
  },
  {
    id: "address",
    label: "Street address",
    type: "text",
    autocomplete: "address-line1",
  },
  {
    id: "state",
    label: "State",
    type: "text",
    autocomplete: "address-level1",
  },
  {
    id: "city",
    label: "City",
    type: "text",
    autocomplete: "address-level2",
  },
  {
    id: "postal-code",
    label: "Postal code",
    type: "text",
    autocomplete: "postal-code",
  },
  {
    id: "country",
    label: "Country",
    type: "text",
    autocomplete: "country-name",
  },
];

/** Both sections are in the same form: their ids have to be different */
const prefixIds = (prefix: string, fields: FormFieldDefinition[]) =>
  fields.map((field) => ({ ...field, id: `${prefix}-${field.id}` }));

/** Fields rendered in a sub-frame: `/frame/[name]` */
export const Frames = {
  login: [EmailField, CurrentPasswordField],
  register: [EmailField, NewPasswordField, ConfirmPasswordField],
  payment: [
    CCNumberField,
    CCSecurityField,
    CCExpMonthSelectField,
    CCExpYearSelectField,
  ],
  checkout: [CCNumberField, CCSecurityField, CCExpField],
} satisfies Record<string, FormFieldDefinition[]>;

export type FrameName = keyof typeof Frames;

export const FormDefinitions: FormDefinition[] = [
  {
    slug: "login-username",
    id: "login",
    home: { group: "Login", icon: "👤" },
    name: "Login username",
    description: "Login form with required username and password fields.",
    fields: [UsernameField, CurrentPasswordField],
    submitText: "Login",
    errorText: "❌ Something went wrong",
    okText: "✅ Logged in !",
  },
  {
    slug: "login-email",
    id: "login",
    home: { group: "Login", icon: "📧" },
    name: "Login email",
    description: "Login form with required email and password fields.",
    fields: [EmailField, CurrentPasswordField],
    submitText: "Login",
    errorText: "❌ Something went wrong",
    okText: "✅ Logged in !",
  },
  {
    slug: "login-2-steps",
    id: "login",
    home: { group: "Login", icon: "🚦" },
    name: "Login steps (1/2)",
    description: "Login form with OTP validation in 2 steps.",
    fields: [EmailField, CurrentPasswordField],
    submitText: "Continue",
    errorText: "❌ Invalid username",
    next: "login-2-steps-otp",
  },
  {
    slug: "login-2-steps-otp",
    id: "login",
    name: "Login steps (2/2)",
    description: "Confirm with your 2FA-linked device",
    fields: [OTPField],
    submitText: "Continue",
    errorText: "❌ Invalid OTP Code",
    okText: "✅ Logged in !",
  },
  {
    slug: "login-3-steps",
    id: "login",
    home: { group: "Login", icon: "🚦" },
    name: "Login steps (1/3)",
    description:
      "Login form with email, password and OTP validation in 3 steps.",
    fields: [EmailField],
    submitText: "Continue",
    errorText: "❌ Invalid username",
    next: "login-3-steps-password",
  },
  {
    slug: "login-3-steps-password",
    id: "login",
    name: "Login steps (2/3)",
    description: "Please enter your password to continue",
    fields: [CurrentPasswordField],
    submitText: "Log in",
    errorText: "❌ Invalid password",
    next: "login-3-steps-otp",
  },
  {
    slug: "login-3-steps-otp",
    id: "login",
    name: "Login steps (3/3)",
    description: "Confirm with your 2FA-linked device",
    fields: [OTPField],
    submitText: "Continue",
    errorText: "❌ Invalid OTP Code",
    okText: "✅ Logged in !",
  },
  {
    slug: "otp",
    id: "mfa",
    home: { group: "Login", icon: "🔑" },
    name: "OTP Code",
    description:
      "One time password field form to test 2FA auto-filling capabilities",
    fields: [OTPField],
    submitText: "Continue",
    errorText: "❌ Invalid OTP Code",
    okText: "✅ OTP Code validated",
  },
  {
    slug: "register-email",
    id: "register",
    home: { group: "Register", icon: "📝" },
    name: "Register email",
    description: "Register form with email and password fields.",
    fields: [EmailField, NewPasswordField, ConfirmPasswordField],
    submitText: "Register",
    errorText: "❌ Something went wrong",
    okText: "✅ Account created !",
  },
  {
    slug: "register-username",
    id: "register",
    home: { group: "Register", icon: "📋" },
    name: "Register username",
    description: "Register form with username and password fields.",
    fields: [UsernameField, NewPasswordField, ConfirmPasswordField],
    submitText: "Sign up",
    errorText: "❌ Something went wrong",
    okText: "✅ Account created !",
  },
  {
    slug: "register-email-username",
    id: "register",
    home: { group: "Register", icon: "🧠" },
    name: "Register email/user",
    description: "Register form with both username, email and password fields.",
    fields: [UsernameField, EmailField, NewPasswordField, ConfirmPasswordField],
    submitText: "Sign up",
    errorText: "❌ Something went wrong",
    okText: "✅ Account created !",
  },
  {
    slug: "register-2-steps",
    id: "register",
    home: { group: "Register", icon: "🚦" },
    name: "Register steps (1/2)",
    description:
      "Register form with email and password fields in multiple steps.",
    fields: [EmailField],
    submitText: "Continue",
    errorText: "❌ Something went wrong",
    next: "register-2-steps-password",
  },
  {
    slug: "register-2-steps-password",
    id: "register",
    name: "Register steps (2/2)",
    description: "Pick a password to continue registration",
    fields: [NewPasswordField, ConfirmPasswordField],
    submitText: "Continue",
    errorText: "❌ Something went wrong",
    okText: "✅ Account created !",
  },
  {
    slug: "password-reset",
    id: "password-change",
    home: { group: "Password", icon: "🔐" },
    name: "Password reset",
    description: "A simple password change form with a single field",
    fields: [NewPasswordField],
    submitText: "Change password",
    errorText: "❌ Something went wrong",
    okText: "✅ Password changed !",
  },
  {
    slug: "password-change",
    id: "password-change",
    home: { group: "Password", icon: "🔐" },
    name: "Password change",
    description: "A password change form with current password confirmation",
    fields: [
      {
        ...CurrentPasswordField,
        id: "current-password",
        label: "Current password",
      },
      NewPasswordField,
      ConfirmPasswordField,
    ],
    submitText: "Reset password",
    errorText: "❌ Something went wrong",
    okText: "✅ Password changed !",
  },
  {
    slug: "identity",
    id: "identity-simple",
    home: { group: "Identity & payment", icon: "🪪" },
    name: "Identity basic",
    description: "A simple identity form with a single section",
    fields: IdentitySection,
    submitText: "Submit",
    errorText: "❌ Something went wrong",
    okText: "✅ Identity saved !",
  },
  {
    slug: "identity-sections",
    id: "identity-sections",
    home: { group: "Identity & payment", icon: "🪪" },
    name: "Identity sections",
    description: "An identity form with multiple sections",
    fields: [
      { type: "separator", label: "1. Billing" },
      ...prefixIds("billing", IdentitySection),
      { type: "separator", label: "2. Shipping" },
      ...prefixIds("shipping", IdentitySection),
    ],
    submitText: "Submit",
    errorText: "❌ Something went wrong",
    okText: "✅ Identity saved !",
  },
  {
    slug: "login-iframe",
    id: "login",
    home: { group: "Login", icon: "🖼️" },
    name: "Login iframe",
    description:
      "Login form with email and password fields nested in a sub-frame.",
    fields: [
      { type: "frame", id: "login-frame", frame: "login", height: 200 },
    ],
    submitText: "Login",
    errorText: "❌ Something went wrong",
    okText: "✅ Logged in !",
  },
  {
    slug: "register-iframe",
    id: "register",
    home: { group: "Register", icon: "🖼️" },
    name: "Register iframe",
    description:
      "Register form with email and password fields nested in a sub-frame.",
    fields: [
      { type: "frame", id: "register-frame", frame: "register", height: 300 },
    ],
    submitText: "Register",
    errorText: "❌ Something went wrong",
    okText: "✅ Account created !",
  },
  {
    slug: "payment",
    id: "cc-payment",
    home: { group: "Identity & payment", icon: "💳" },
    name: "Payment form",
    description: "A payment form with fields nested in sub-frames",
    fields: [
      { type: "frame", id: "cc-number-frame", frame: "payment", height: 420 },
    ],
    submitText: "Submit",
    errorText: "❌ Something went wrong",
    okText: "✅ Payment confirmed !",
  },
  {
    slug: "checkout",
    id: "cc-checkout",
    home: { group: "Identity & payment", icon: "🛒" },
    name: "Checkout form",
    description: "A checkout form with mixed fields nested in sub-frames",
    fields: [
      { type: "separator", label: "1. Shipping" },
      ...IdentitySection,
      { type: "separator", label: "2. Billing" },
      CCName,
      { type: "frame", id: "cc-number-frame", frame: "checkout", height: 305 },
    ],
    submitText: "Submit",
    errorText: "❌ Something went wrong",
    okText: "✅ Payment confirmed !",
  },
];

export const findForm = (slug: unknown) =>
  FormDefinitions.find((form) => form.slug === slug);
