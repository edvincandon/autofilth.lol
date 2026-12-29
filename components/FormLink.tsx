import { FC } from "react";

type Props = {
  href: string;
  icon: string;
  title: string;
  description: string;
};

export const FormLink: FC<Props> = ({ href, icon, title, description }) => (
  <a
    href={href}
    className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white/[0.07] active:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-white/60"
    rel="noopener noreferrer"
  >
    <span className="w-8 shrink-0 text-center text-2xl leading-none">
      {icon}
    </span>
    <span className="min-w-0 flex-1">
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="mt-0.5 text-xs leading-5 text-white/60">{description}</p>
    </span>
    <span
      aria-hidden
      className="text-lg leading-none text-white/30 transition-colors group-hover:text-indigo-200"
    >
      ›
    </span>
  </a>
);
