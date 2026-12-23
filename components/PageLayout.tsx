import { PageTitle } from "@/components/PageTitle";
import { CARD_CLASS } from "@/components/styles";
import { ComponentPropsWithRef, FC, ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  children: ReactNode;
  /** rendered below the main card */
  after?: ReactNode;
  main?: Pick<ComponentPropsWithRef<"main">, "ref" | "style">;
};

export const PageLayout: FC<Props> = ({
  title,
  description,
  children,
  after,
  main,
}) => (
  <div className="mx-auto flex w-[min(22rem,calc(100vw-1.5rem))] flex-col gap-3 py-6 sm:py-10">
    <main
      {...main}
      className={`flex flex-col items-center gap-6 px-4 py-6 ${CARD_CLASS}`}
    >
      <PageTitle title={title} description={description} />
      {children}
    </main>
    {after}
  </div>
);
