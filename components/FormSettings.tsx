import { RadioGroup } from "@/components/RadioGroup";
import { CARD_CLASS, LINK_CLASS } from "@/components/styles";
import { FormMode, ResponseStatus, ResponseStatuses } from "@/lib/definitions";
import { HOSTS } from "@/lib/hosts";
import { ShadowOptions } from "@/lib/shadow";
import { FC } from "react";

export type FormState = {
  mode: FormMode;
  status: ResponseStatus;
  frameOrigin: string;
};

export const DEFAULT_STATE: FormState = {
  mode: "form_submit:action",
  status: 200,
  frameOrigin: "",
};

const ModeOptions: { label: string; hint: string; value: FormMode }[] = [
  { label: "Action", hint: "submit, then navigate", value: "form_submit:action" },
  { label: "Ajax", hint: "submit event, then fetch", value: "form_submit:ajax" },
  { label: "Dynamic", hint: "no submit event", value: "dynamic:ajax" },
];

const ResponseOptions = ResponseStatuses.map(({ label, value }) => ({
  label: String(value),
  hint: label,
  value,
}));

/** Subdomain only, the hint has the full domain */
const FrameOptions = [
  { label: "Same", hint: "Same origin", value: "" },
  ...HOSTS.map((host) => ({
    label: host === "autofilth.lol" ? "Apex" : host.split(".")[0],
    hint: host,
    value: `https://${host}`,
  })),
];

type Props = {
  state: FormState;
  onChange: (state: FormState) => void;
  shadow: string;
  onShadowChange: (shadow: string) => void;
  hasFrames: boolean;
};

export const FormSettings: FC<Props> = ({
  state,
  onChange,
  shadow,
  onShadowChange,
  hasFrames,
}) => (
  <aside
    aria-label="Options"
    className={`flex flex-col gap-5 px-4 pb-4 pt-2 ${CARD_CLASS}`}
  >
    <div className="-mb-3 flex items-center justify-between">
      <h3 className="text-sm font-semibold">Settings</h3>
      <button
        type="button"
        className={LINK_CLASS}
        onClick={() => {
          onChange(DEFAULT_STATE);
          onShadowChange("");
        }}
      >
        Reset
      </button>
    </div>
    <RadioGroup
      label="Mode"
      options={ModeOptions}
      value={state.mode}
      onChange={(mode) => onChange({ ...state, mode })}
    />
    <RadioGroup
      label="Response"
      options={ResponseOptions}
      value={state.status}
      onChange={(status) => onChange({ ...state, status })}
    />
    <RadioGroup
      label="Shadow DOM"
      options={ShadowOptions}
      value={shadow}
      onChange={onShadowChange}
    />
    {hasFrames && (
      <RadioGroup
        label="Frame origin"
        options={FrameOptions}
        value={state.frameOrigin ?? ""}
        onChange={(frameOrigin) => onChange({ ...state, frameOrigin })}
      />
    )}
  </aside>
);
