import { parseShadow } from "@/lib/shadow";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export const useShadow = () => {
  const params = useSearchParams();
  const [value, setValue] = useState(() => params.get("shadow") ?? "");
  const config = useMemo(() => parseShadow(value), [value]);

  const update = (next: string) => {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("shadow", next);
    else url.searchParams.delete("shadow");
    window.history.replaceState({}, "", url);
    setValue(next);
  };

  return { value, config, update };
};
