import { CARD_CLASS } from "@/components/styles";
import { ComponentPropsWithRef, FC, ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  children: ReactNode;
  /** rendered below the main card */
  after?: ReactNode;
  /** more room on desktop, for forms on two columns */
  wide?: boolean;
  main?: Pick<ComponentPropsWithRef<"main">, "ref" | "style">;
};

export const PageLayout: FC<Props> = ({
  title,
  description,
  children,
  after,
  wide,
  main,
}) => (
  <div
    className={`mx-auto flex w-[min(22rem,calc(100vw-1.5rem))] flex-col gap-3 py-6 sm:py-10 ${
      wide ? "md:w-[44rem]" : ""
    }`}
  >
    <main
      {...main}
      className={`flex flex-col items-center gap-6 px-4 py-6 ${CARD_CLASS}`}
    >
      <div className="w-full">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-white/60">{description}</p>
      </div>
      {children}
    </main>
    {after}
  </div>
);
