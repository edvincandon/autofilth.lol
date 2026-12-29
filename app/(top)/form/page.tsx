"use client";

import { FieldGroup } from "@/components/FieldGroup";
import {
  DEFAULT_STATE,
  FormSettings,
  FormState,
} from "@/components/FormSettings";
import { PageLayout } from "@/components/PageLayout";
import { Shadow } from "@/components/Shadow";
import { useFormDefinition } from "@/hooks/useFormDefinition";
import { FormResult, useFormResult } from "@/hooks/useFormResult";
import { useShadow } from "@/hooks/useShadow";
import { BUTTON_CLASS } from "@/components/styles";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useRef, useState } from "react";

/** Longer forms are on two columns on desktop */
const MAX_SINGLE_COLUMN_FIELDS = 4;

export default function Form() {
  const [config, setConfig] = useFormDefinition();
  const [result, setResult] = useFormResult();
  const form = useRef<HTMLFormElement>(null);
  const shadow = useShadow();
  const main = useRef<HTMLElement>(null);
  /* set when switching shadow mode, as it remounts the form: the options
   * should neither lose the focus nor move */
  const [minHeight, setMinHeight] = useState<number>();

  const [state, setState] = useLocalStorage<FormState>(
    "form_state",
    DEFAULT_STATE
  );

  if (!config) return window.location.replace("/");

  const wide = config.form.fields.length > MAX_SINGLE_COLUMN_FIELDS;
  const hasFrameFields = config.form.fields.some((f) => f.type === "frame");

  const onShadowChange = (value: string) => {
    if (value === shadow.value) return;
    setMinHeight(main.current?.offsetHeight);
    shadow.update(value);
  };

  const ajaxSubmit = async () => {
    setMinHeight(undefined);
    try {
      const body = new FormData(form.current!);
      const next = body.get("next");
      const { ok } = await (
        await fetch("/api/submit", { method: "POST", body })
      ).json();

      if (ok && next) setConfig(next.toString());
      else setResult(ok ? FormResult.SUCCESS : FormResult.ERROR);
    } catch {
      setResult(FormResult.ERROR);
    }
  };

  const submitEl = (
    <button
      className={`col-span-full mt-2 ${BUTTON_CLASS}`}
      {...(state.mode === "dynamic:ajax"
        ? {
            type: "button",
            onClick: () => {
              const valid = form.current?.reportValidity();
              if (valid) ajaxSubmit();
            },
          }
        : shadow.config?.fields
        ? {
            /* a shadow button has no light DOM form owner */
            type: "button",
            onClick: () => form.current?.requestSubmit(),
          }
        : { type: "submit" })}
    >
      {shadow.config?.fields ? <slot /> : config.form.submitText}
    </button>
  );

  const formEl = (
    <form
      key={shadow.value}
      ref={form}
      id={config.form.id}
      className="w-full"
      {...(() => {
        switch (state.mode) {
          case "form_submit:action":
            return {
              method: "POST",
              action: "/api/submit",
            };

          case "form_submit:ajax":
            return {
              onSubmit: (e) => {
                e.preventDefault();
                ajaxSubmit();
              },
            };

          case "dynamic:ajax":
            return {
              onSubmit: (e) => {
                e.preventDefault();
              },
            };
        }
      })()}
    >
      <input type="hidden" name="definition" value={config.definition} />
      <input type="hidden" name="mode" value={state.mode} />
      <input type="hidden" name="status" value={state.status} />

      {shadow.config && (
        <input type="hidden" name="shadow" value={shadow.value} />
      )}

      {config.form.next && (
        <input
          type="hidden"
          name="next"
          value={btoa(
            encodeURIComponent(JSON.stringify(config.form.next))
          )}
        />
      )}

      <div className={`grid gap-x-4 gap-y-6 ${wide ? "md:grid-cols-2" : ""}`}>
        <FieldGroup
          fields={config.form.fields}
          frameOrigin={state.frameOrigin}
          shadow={shadow}
          noFocus={minHeight !== undefined}
        />

        {shadow.config?.fields ? (
          <Shadow
            tag="x-button"
            className="col-span-full"
            config={shadow.config}
            slotted={config.form.submitText}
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
      title={config.form.name}
      description={config.form.description}
      wide={wide}
      main={{ ref: main, style: { minHeight } }}
      after={
        <FormSettings
          state={state}
          onChange={setState}
          shadow={shadow.config ? shadow.value : ""}
          onShadowChange={onShadowChange}
          hasFrames={hasFrameFields}
        />
      }
    >
      {result === FormResult.SUCCESS && (
        <div className="w-full text-sm text-emerald-300">
          {config.form.okText}
        </div>
      )}

      {result === FormResult.ERROR && (
        <div className="w-full text-sm text-rose-300">
          {config.form.errorText}
        </div>
      )}

      {result !== FormResult.SUCCESS &&
        (shadow.config?.form ? (
          <Shadow
            tag="x-form"
            className="w-full"
            config={shadow.config}
          >
            {formEl}
          </Shadow>
        ) : (
          formEl
        ))}
    </PageLayout>
  );
}
