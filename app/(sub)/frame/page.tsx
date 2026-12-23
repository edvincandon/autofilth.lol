"use client";

import { FieldGroup } from "@/components/FieldGroup";
import { Shadow } from "@/components/Shadow";
import { useFormDefinition } from "@/hooks/useFormDefinition";
import { useShadow } from "@/hooks/useShadow";

export default function FormFrame() {
  const [config] = useFormDefinition();
  const shadow = useShadow();
  if (!config) return null;

  const fields = (
    <div className="grid grid-cols-1 gap-y-6">
      <FieldGroup fields={config.form.fields} shadow={shadow} noFocus />
    </div>
  );

  return shadow.config?.form ? (
    <Shadow tag="x-form" config={shadow.config}>
      {fields}
    </Shadow>
  ) : (
    fields
  );
}
