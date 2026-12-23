"use client";

import { Field } from "@/components/Field";
import { PageLayout } from "@/components/PageLayout";
import { Shadow, copyPageStyles } from "@/components/Shadow";
import { BUTTON_CLASS, CARD_CLASS, FIELD_CLASS } from "@/components/styles";
import { FormFieldDefinition } from "@/lib/definitions";
import { ShadowCaseName } from "@/lib/shadow";
import { FC, ReactNode, useCallback, useEffect, useRef, useState } from "react";

const EMPTY_ROOTS = 2_000;

const OPEN = { closed: false, late: false };
const CLOSED = { closed: true, late: false };

const EmailField: FormFieldDefinition = {
  id: "email",
  type: "email",
  label: "Email",
  autocomplete: "username",
  required: true,
};

const PasswordField: FormFieldDefinition = {
  id: "password",
  type: "password",
  label: "Password",
  autocomplete: "current-password",
  required: true,
};

type CaseProps = { onSubmit: () => void };

type FormProps = CaseProps & { submitText?: ReactNode; children: ReactNode };

const Form: FC<FormProps> = ({ onSubmit, submitText = "Login", children }) => (
  <form
    className="grid w-full gap-6"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    {children}
    <button className={`mt-2 ${BUTTON_CLASS}`}>{submitText}</button>
  </form>
);

const LoginForm: FC<CaseProps> = ({ onSubmit }) => (
  <Form onSubmit={onSubmit}>
    <Field {...EmailField} />
    <Field {...PasswordField} />
  </Form>
);

/** Any `div` may host a closed root: checking for custom elements is not enough */
const PlainHost: FC<CaseProps> = ({ onSubmit }) => (
  <Shadow tag="div" className="w-full" config={CLOSED}>
    <LoginForm onSubmit={onSubmit} />
  </Shadow>
);

/** The second step is added without any mutation visible from the document */
const Steps: FC<CaseProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);

  return (
    <Shadow tag="x-login" className="w-full" config={CLOSED}>
      {step === 1 ? (
        <Form key={step} onSubmit={() => setStep(2)} submitText="Continue">
          <Field {...EmailField} />
        </Form>
      ) : (
        <Form key={step} onSubmit={onSubmit}>
          <Field {...PasswordField} />
        </Form>
      )}
    </Shadow>
  );
};

/** Performance: the roots should not slow down the detection of the form */
const EmptyRoots: FC<CaseProps> = ({ onSubmit }) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hosts = Array.from({ length: EMPTY_ROOTS }, (_, idx) => {
      const host = document.createElement("x-item");
      const root = host.attachShadow({ mode: "closed" });
      root.innerHTML = `<div><span>Item ${idx}</span></div>`;
      return host;
    });
    container.current?.replaceChildren(...hosts);
  }, []);

  return (
    <>
      <LoginForm onSubmit={onSubmit} />
      {/* still rendered: hidden elements could be skipped */}
      <div ref={container} className="fixed -left-[9999px] top-0 w-80" />
    </>
  );
};

type InputProps = { placeholder?: string };

const EmailInput: FC<InputProps> = (props) => (
  <input
    type="email"
    name="email"
    autoComplete="username"
    className={FIELD_CLASS}
    {...props}
  />
);

const PasswordInput: FC<InputProps> = (props) => (
  <input
    type="password"
    name="password"
    autoComplete="current-password"
    className={FIELD_CLASS}
    {...props}
  />
);

/* Fields are direct children of their root in the sibling cases: `parentElement`
 * is null for all of them, but they must not end up in the same form */
const SiblingLogin: FC<CaseProps> = ({ onSubmit }) => (
  <Shadow tag="x-login" className="w-full gap-4" config={OPEN}>
    <EmailInput placeholder="Email" />
    <PasswordInput placeholder="Password" />
    <button type="button" onClick={onSubmit} className={BUTTON_CLASS}>
      Login
    </button>
  </Shadow>
);

const SiblingNewsletter: FC<CaseProps> = ({ onSubmit }) => (
  <Shadow tag="x-newsletter" className="w-full gap-4" config={OPEN}>
    <input
      type="email"
      name="newsletter"
      placeholder="Your email"
      className={FIELD_CLASS}
    />
    <button type="button" onClick={onSubmit} className={BUTTON_CLASS}>
      Subscribe
    </button>
  </Shadow>
);

const NestedField: FC<{ label: string; children: ReactNode }> = ({
  label,
  children,
}) => (
  <Shadow tag="x-field" className="gap-2" config={OPEN}>
    <span className="text-sm leading-6 text-white/80">{label}</span>
    <Shadow tag="x-input" config={OPEN}>
      {children}
    </Shadow>
  </Shadow>
);

/** One root per component, as in apps built on a design system: no root has both
 * a label and its input, or two fields */
const NestedRoots: FC<CaseProps> = ({ onSubmit }) => (
  <Shadow tag="x-app" className="w-full" config={OPEN}>
    <Shadow tag="x-login" config={OPEN}>
      <form className="grid gap-6">
        <NestedField label="Email">
          <EmailInput />
        </NestedField>
        <NestedField label="Password">
          <PasswordInput />
        </NestedField>
        <Shadow tag="x-button" config={OPEN}>
          {/* not owned by the form, which is in another root */}
          <button
            type="button"
            onClick={onSubmit}
            className={`mt-2 ${BUTTON_CLASS}`}
          >
            Login
          </button>
        </Shadow>
      </form>
    </Shadow>
  </Shadow>
);

const Text: FC<{ children: string }> = ({ children }) => (
  <Shadow tag="x-text" config={OPEN}>
    {children}
  </Shadow>
);

const LABEL_CLASS = "grid gap-2 text-sm leading-6 text-white/80";

/** A register form, but only its text says so: without reading the roots, it looks
 * like a login. The page title and the attributes are neutral on purpose. */
const TextRoots: FC<CaseProps> = ({ onSubmit }) => (
  <Form onSubmit={onSubmit} submitText={<Text>Create account</Text>}>
    <h2 className="text-base font-semibold">
      <Text>Create your account</Text>
    </h2>
    <label className={LABEL_CLASS}>
      <Text>Email</Text>
      <input id="field-1" type="text" className={FIELD_CLASS} required />
    </label>
    <label className={LABEL_CLASS}>
      <Text>Password</Text>
      <input id="field-2" type="password" className={FIELD_CLASS} required />
    </label>
  </Form>
);

/* The parser attaches the root, there is no `attachShadow` call. The form is in
 * the root, its fields are in the light DOM. */
const DECLARATIVE_HTML = `
<x-login>
  <template shadowrootmode="open">
    <form class="grid gap-6">
      <slot name="email"></slot>
      <slot name="password"></slot>
      <button class="mt-2 ${BUTTON_CLASS}">Login</button>
    </form>
  </template>
  <label slot="email" class="${LABEL_CLASS}">Email <input type="email" name="email" autocomplete="username" class="${FIELD_CLASS}" /></label>
  <label slot="password" class="${LABEL_CLASS}">Password <input type="password" name="password" autocomplete="current-password" class="${FIELD_CLASS}" /></label>
</x-login>`;

const DeclarativeSlots: FC<CaseProps> = ({ onSubmit }) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current?.firstElementChild?.shadowRoot;
    if (!root) return;

    if (!root.querySelector("link, style")) copyPageStyles(root);
    root.querySelector("form")!.onsubmit = (event) => {
      event.preventDefault();
      onSubmit();
    };
  }, [onSubmit]);

  return (
    <div
      ref={container}
      className="w-full"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: DECLARATIVE_HTML }}
    />
  );
};

const Cases: Record<ShadowCaseName, FC<CaseProps>> = {
  "sibling-forms": SiblingLogin,
  "nested-roots": NestedRoots,
  "text-roots": TextRoots,
  "empty-roots": EmptyRoots,
  "plain-host": PlainHost,
  "declarative-slots": DeclarativeSlots,
  steps: Steps,
};

const useSubmit = (): [boolean, () => void] => {
  const [submitted, setSubmitted] = useState(false);

  const submit = useCallback(async () => {
    const body = new FormData();
    body.set("mode", "form_submit:ajax");
    const { ok } = await fetch("/api/submit", { method: "POST", body });
    setSubmitted(ok);
  }, []);

  return [submitted, submit];
};

const Success: FC<{ children: string }> = ({ children }) => (
  <div className="w-full text-sm text-emerald-300">{children}</div>
);

/** A `footer`, as on most sites: it is not part of the login next to it */
const Newsletter = () => {
  const [submitted, submit] = useSubmit();

  return (
    <footer className={`px-4 py-6 ${CARD_CLASS}`}>
      {submitted ? (
        <Success>✅ Subscribed !</Success>
      ) : (
        <SiblingNewsletter onSubmit={submit} />
      )}
    </footer>
  );
};

type Props = { name: ShadowCaseName; title: string; description: string };

export const ShadowCase: FC<Props> = ({ name, title, description }) => {
  const [submitted, submit] = useSubmit();
  const Case = Cases[name];

  return (
    <PageLayout
      title={title}
      description={description}
      after={name === "sibling-forms" && <Newsletter />}
    >
      {submitted ? <Success>✅ Submitted !</Success> : <Case onSubmit={submit} />}
    </PageLayout>
  );
};
