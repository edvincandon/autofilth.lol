import { Field } from "@/components/Field";
import { Shadow } from "@/components/Shadow";
import { FormDefinition } from "@/lib/definitions";
import { ShadowConfig } from "@/lib/shadow";
import { FC } from "react";

type Props = {
  fields: FormDefinition["fields"];
  noFocus?: boolean;
  frameOrigin?: string;
  shadow?: { value: string; config: ShadowConfig | null };
};

export const FieldGroup: FC<Props> = ({ fields, noFocus, frameOrigin, shadow }) =>
  fields.map((field, idx) => {
    switch (field.type) {
      case "separator":
        return (
          <h3 className="col-span-full pt-4 text-base font-semibold text-white" key={`section-${idx}`}>
            {field.label}
          </h3>
        );

      case "frame":
        const def = btoa(encodeURIComponent(JSON.stringify(field.form)));
        const shadowParam = shadow?.config ? `&shadow=${shadow.value}` : "";
        const src = `${frameOrigin ?? ""}/frame?definition=${def}${shadowParam}`;
        return (
          <div key={field.id} className="col-span-full">
            <iframe
              id={field.id}
              className="w-full"
              src={src}
              height={field.height}
            />
          </div>
        );
      default:
        const el = (
          <Field key={field.id} autoFocus={!noFocus && idx === 0} {...field} />
        );

        return shadow?.config?.fields ? (
          <Shadow
            key={field.id}
            tag="x-field"
            config={shadow.config}
            label={field.label}
          >
            {el}
          </Shadow>
        ) : (
          el
        );
    }
  });
