import { FormFieldDefinition } from "@/lib/definitions";
import { FIELD_CLASS } from "@/components/styles";
import { FC, useEffect, useRef } from "react";

export const Field: FC<FormFieldDefinition> = (props) => {
  const input = useRef<HTMLInputElement>(null);
  const autoFocus = useRef(props.autoFocus);

  /* `autoFocus` would let iOS scroll the header out of the screen */
  useEffect(() => {
    if (autoFocus.current) input.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div>
      <label
        htmlFor={props.id}
        className="block text-sm leading-6 text-white/80"
      >
        {props.label}
      </label>
      <div className="mt-2">
        {props.type === "select" ? (
          <select
            name={props.id}
            id={props.id}
            autoComplete={props.autocomplete}
            className={FIELD_CLASS}
            required={props.required}
          >
            {props.options.map(({ label, value }) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
        ) : (
          <input
            ref={input}
            type={props.type}
            name={props.id}
            id={props.id}
            autoComplete={props.autocomplete}
            required={props.required}
            inputMode={props.inputMode}
            className={FIELD_CLASS}
          />
        )}
      </div>
    </div>
  );
};
