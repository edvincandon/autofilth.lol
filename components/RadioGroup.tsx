import { KeyboardEvent, useId } from "react";

type Props<T extends string | number> = {
  label: string;
  value: T;
  /** `hint` explains the selected option */
  options: { label: string; hint?: string; value: T }[];
  onChange: (value: T) => void;
};

/** Buttons rather than inputs: password managers would pick those up */
export const RadioGroup = <T extends string | number>({
  label,
  value,
  options,
  onChange,
}: Props<T>) => {
  const id = useId();
  const last = options.length - 1;
  const selected = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const prev = selected === 0 ? last : selected - 1;
    const next = selected === last ? 0 : selected + 1;
    const target = {
      ArrowLeft: prev,
      ArrowUp: prev,
      ArrowRight: next,
      ArrowDown: next,
      Home: 0,
      End: last,
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    onChange(options[target].value);
    (event.currentTarget.children[target] as HTMLElement).focus();
  };

  return (
    <div>
      <div className="mb-2 flex justify-between gap-4 text-xs">
        <span id={id} className="shrink-0 font-medium text-white/80">
          {label}
        </span>
        <span className="truncate text-white/50">{options[selected].hint}</span>
      </div>
      <div
        role="radiogroup"
        aria-labelledby={id}
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-1 rounded-xl bg-white/[0.05] p-1"
      >
        {options.map((option, idx) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={idx === selected}
            tabIndex={idx === selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className="min-h-[44px] flex-auto rounded-lg px-2 text-xs text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60 aria-checked:bg-white/[0.16] aria-checked:font-medium aria-checked:text-white sm:min-h-[32px]"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};
