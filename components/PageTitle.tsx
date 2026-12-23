import { splitEmoji } from "@/lib/emoji";
import { FC } from "react";

type Props = { title: string; description: string };

export const PageTitle: FC<Props> = ({ title, description }) => (
  <div className="w-full">
    <h2 className="text-lg font-semibold tracking-tight">
      {splitEmoji(title)[1]}
    </h2>
    <p className="mt-1 text-sm leading-6 text-white/60">{description}</p>
  </div>
);
