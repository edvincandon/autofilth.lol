import { Field } from "@/components/Field";
import { FormDefinition } from "@/definitions";
import { FC } from "react";

type Props = {
  fields: FormDefinition["fields"];
  noFocus?: boolean;
  frameOrigin?: string;
};

export const FieldGroup: FC<Props> = ({ fields, noFocus, frameOrigin }) =>
  fields.map((field, idx) => {
    switch (field.type) {
      case "separator":
        return (
          <h3 className="pt-4 text-base font-semibold text-white" key={`section-${idx}`}>
            {field.label}
          </h3>
        );

      case "frame":
        const def = btoa(encodeURIComponent(JSON.stringify(field.form)));
        const src = `${frameOrigin ?? ""}/frame?definition=${def}`;
        return (
          <div key={field.id}>
            <iframe
              id={field.id}
              className="w-full"
              src={src}
              height={field.height}
            />
          </div>
        );
      default:
        return (
          <Field key={field.id} autoFocus={!noFocus && idx === 0} {...field} />
        );
    }
  });
