import { parseShadow } from "@/lib/shadow";
import { useSearchParams } from "next/navigation";

const update = (value: string) => {
  const url = new URL(window.location.href);
  if (value) url.searchParams.set("shadow", value);
  else url.searchParams.delete("shadow");
  /* Next.js updates `useSearchParams` from it */
  window.history.replaceState({}, "", url);
};

export const useShadow = () => {
  const value = useSearchParams().get("shadow") ?? "";
  return { value, config: parseShadow(value), update };
};
