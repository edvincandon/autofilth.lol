"use client";

import { FieldGroup } from "@/components/FieldGroup";
import {
  DEFAULT_STATE,
  FormSettings,
  FormState,
} from "@/components/FormSettings";
import { PageLayout } from "@/components/PageLayout";
import { Shadow } from "@/components/Shadow";
import { BUTTON_CLASS } from "@/components/styles";
import { FormResult, useFormResult } from "@/hooks/useFormResult";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useShadow } from "@/hooks/useShadow";
import { findForm } from "@/lib/definitions";
import { FC, SubmitEvent, useRef, useState } from "react";

/** Longer forms are on two columns on desktop */
const MAX_SINGLE_COLUMN_FIELDS = 4;

export const TestForm: FC<{ slug: string }> = ({ slug }) => {
  /* the ajax modes render the next step without a navigation */
  const [step, setStep] = useState(slug);
  const definition = findForm(step)!;

  const [result, setResult] = useFormResult();
  const [state, setState] = useLocalStorage<FormState>(
    "form_state",
    DEFAULT_STATE
  );
  const shadow = useShadow();
  const form = useRef<HTMLFormElement>(null);
  const content = useRef<HTMLDivElement>(null);
  /* set when switching shadow mode, as it remounts the form: the options
   * should neither lose the focus nor move */
  const [minHeight, setMinHeight] = useState<number>();

  const wide = definition.fields.length > MAX_SINGLE_COLUMN_FIELDS;

  const onShadowChange = (value: string) => {
    if (value === shadow.value) return;
    setMinHeight(content.current?.offsetHeight);
    shadow.update(value);
  };

  const ajaxSubmit = async () => {
    setMinHeight(undefined);
    try {
      const body = new FormData(form.current!);
      const { ok } = await (
        await fetch("/api/submit", { method: "POST", body })
      ).json();

      if (ok && definition.next) setStep(definition.next);
      else setResult(ok ? FormResult.SUCCESS : FormResult.ERROR);
    } catch {
      setResult(FormResult.ERROR);
    }
  };

  const onSubmit = (event: SubmitEvent) => {
    if (state.mode === "form_submit:action") return;
    event.preventDefault();
    if (state.mode === "form_submit:ajax") ajaxSubmit();
  };

  /* only for `type="button"` */
  const onClick = () => {
    if (state.mode !== "dynamic:ajax") form.current?.requestSubmit();
    else if (form.current?.reportValidity()) ajaxSubmit();
  };

  /* a shadow button has no light DOM form owner */
  const native = state.mode !== "dynamic:ajax" && !shadow.config?.fields;

  const submitEl = (
    <button
      className={`col-span-full mt-2 ${BUTTON_CLASS}`}
      type={native ? "submit" : "button"}
      onClick={native ? undefined : onClick}
    >
      {shadow.config?.fields ? <slot /> : definition.submitText}
    </button>
  );

  const formEl = (
    <form
      ref={form}
      id={definition.id}
      className="w-full"
      onSubmit={onSubmit}
      {...(state.mode === "form_submit:action" && {
        method: "POST",
        action: "/api/submit",
      })}
    >
      <input type="hidden" name="form" value={definition.slug} />
      <input type="hidden" name="mode" value={state.mode} />
      <input type="hidden" name="status" value={state.status} />

      {shadow.config && (
        <input type="hidden" name="shadow" value={shadow.value} />
      )}

      <div className={`grid gap-x-4 gap-y-6 ${wide ? "md:grid-cols-2" : ""}`}>
        <FieldGroup
          fields={definition.fields}
          frameOrigin={state.frameOrigin}
          shadow={shadow}
          noFocus={minHeight !== undefined}
        />

        {shadow.config?.fields ? (
          <Shadow
            tag="x-button"
            className="col-span-full"
            config={shadow.config}
            slotted={definition.submitText}
          >
            {submitEl}
          </Shadow>
        ) : (
          submitEl
        )}
      </div>
    </form>
  );

  return (
    <PageLayout
      title={definition.name}
      description={definition.description}
      wide={wide}
      after={
        <FormSettings
          state={state}
          onChange={setState}
          shadow={shadow.config ? shadow.value : ""}
          onShadowChange={onShadowChange}
          hasFrames={definition.fields.some(({ type }) => type === "frame")}
        />
      }
    >
      <div
        key={shadow.value}
        ref={content}
        style={{ minHeight }}
        className="flex w-full flex-col gap-6"
      >
        {result === FormResult.SUCCESS && (
          <div className="text-sm text-emerald-300">{definition.okText}</div>
        )}

        {result === FormResult.ERROR && (
          <div className="text-sm text-rose-300">{definition.errorText}</div>
        )}

        {result !== FormResult.SUCCESS &&
          (shadow.config?.form ? (
            <Shadow tag="x-form" className="w-full" config={shadow.config}>
              {formEl}
            </Shadow>
          ) : (
            formEl
          ))}
      </div>
    </PageLayout>
  );
};
