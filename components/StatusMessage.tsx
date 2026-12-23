import { FC } from "react";

type Props = { message: string };

const getMessageVariant = (message: string) => {
  if (message.startsWith("✅")) return "text-emerald-300";
  if (message.startsWith("🗑️")) return "text-amber-300";
  return "text-rose-300";
};

export const StatusMessage: FC<Props> = ({ message }) =>
  message && (
    <div
      className={`w-full max-w-xs text-xs text-center ${getMessageVariant(
        message
      )}`}
    >
      {message}
    </div>
  );
