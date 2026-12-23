"use client";

import { FieldGroup } from "@/components/FieldGroup";
import { PageLayout } from "@/components/PageLayout";
import { RadioGroup } from "@/components/RadioGroup";
import {
  FormMode,
  FrameOrigins,
  ResponseStatus,
  ResponseStatuses,
} from "@/definitions";
import { useFormDefinition } from "@/hooks/useFormDefinition";
import { FormResult, useFormResult } from "@/hooks/useFormResult";
import { BUTTON_CLASS, CARD_CLASS, LINK_CLASS } from "@/components/styles";
import { useLocalStorage } from "@/utils";
import { useRef, useState } from "react";

type FormState = { mode: FormMode; status: ResponseStatus; frameOrigin: string };

const ResponseOptions = ResponseStatuses.map(({ label, value }) => ({
  label: String(value),
  hint: label,
  value,
}));

const ModeOptions: { label: string; hint: string; value: FormMode }[] = [
  { label: "Action", hint: "submit, then navigate", value: "form_submit:action" },
  { label: "Ajax", hint: "submit event, then fetch", value: "form_submit:ajax" },
  { label: "Dynamic", hint: "no submit event", value: "dynamic:ajax" },
];

const FrameOptions = FrameOrigins.map(({ label, value }) => ({
  label: value ? label.replace(".autofilth.lol", "") : "Same",
  hint: label,
  value,
}));

const DEFAULT_STATE: FormState = {
  mode: "form_submit:action",
  status: 200,
  frameOrigin: "",
};

export default function Form() {
  const [config, setConfig] = useFormDefinition();
  const [result, setResult] = useFormResult();
  const form = useRef<HTMLFormElement>(null);

  const [state, setState] = useLocalStorage<FormState>(
    "form_state",
    DEFAULT_STATE
  );

  if (!config) return window.location.replace("/");

  const hasFrameFields = config.form.fields.some((f) => f.type === "frame");

  const ajaxSubmit = async () => {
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
      className={`mt-2 ${BUTTON_CLASS}`}
      {...(state.mode === "dynamic:ajax"
        ? {
            type: "button",
            onClick: () => {
              const valid = form.current?.reportValidity();
              if (valid) ajaxSubmit();
            },
          }
        : { type: "submit" })}
    >
      {config.form.submitText}
    </button>
  );

  const formEl = (
    <form
      ref={form}
      id={config.form.id}
      className="w-[min(20rem,calc(100vw-3.5rem))]"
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

      {config.form.next && (
        <input
          type="hidden"
          name="next"
          value={btoa(
            encodeURIComponent(JSON.stringify(config.form.next))
          )}
        />
      )}

      <div className="grid grid-cols-1 gap-y-6">
        <FieldGroup
          fields={config.form.fields}
          frameOrigin={state.frameOrigin}
        />

        {submitEl}
      </div>
    </form>
  );

  return (
    <PageLayout
      title={config.form.name}
      description={config.form.description}
      after={
        <aside
          aria-label="Options"
          className={`flex flex-col gap-5 px-4 pb-4 pt-2 ${CARD_CLASS}`}
        >
          <div className="-mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Settings</h3>
            <button
              type="button"
              className={LINK_CLASS}
              onClick={() => setState(DEFAULT_STATE)}
            >
              Reset
            </button>
          </div>
          <RadioGroup
            label="Mode"
            options={ModeOptions}
            value={state.mode}
            onChange={(mode) => setState({ ...state, mode })}
          />
          <RadioGroup
            label="Response"
            options={ResponseOptions}
            value={state.status}
            onChange={(status) => setState({ ...state, status })}
          />
          {hasFrameFields && (
            <RadioGroup
              label="Frame origin"
              options={FrameOptions}
              value={state.frameOrigin ?? ""}
              onChange={(frameOrigin) => setState({ ...state, frameOrigin })}
            />
          )}
        </aside>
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

      {result !== FormResult.SUCCESS && formEl}
    </PageLayout>
  );
}
