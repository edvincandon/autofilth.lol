"use client";

import { FieldGroup } from "@/components/FieldGroup";
import { Shadow } from "@/components/Shadow";
import { useShadow } from "@/hooks/useShadow";
import { FrameName, Frames } from "@/lib/definitions";
import { FC } from "react";

/** The fields of a form which are in a sub-frame */
export const TestFrame: FC<{ name: FrameName }> = ({ name }) => {
  const shadow = useShadow();

  const fields = (
    <div className="grid grid-cols-1 gap-y-6">
      <FieldGroup fields={Frames[name]} shadow={shadow} noFocus />
    </div>
  );

  return shadow.config?.form ? (
    <Shadow tag="x-form" config={shadow.config}>
      {fields}
    </Shadow>
  ) : (
    fields
  );
};
