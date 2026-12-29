import { ShadowConfig, SHADOW_LATE_MS } from "@/lib/shadow";
import { FC, ReactNode, createElement, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  tag: "div" | `x-${string}`;
  className?: string;
  config: Pick<ShadowConfig, "closed" | "late">;
  /** set on the host only, as most component libraries do */
  label?: string;
  /** light DOM children, projected through `<slot>` */
  slotted?: ReactNode;
  /** rendered in the shadow root */
  children: ReactNode;
};

/** Page styles do not cross shadow boundaries */
export const copyPageStyles = (root: ShadowRoot) =>
  document
    .querySelectorAll('link[rel="stylesheet"], style')
    .forEach((style) => root.appendChild(style.cloneNode(true)));

const attach = (host: HTMLElement, tag: string, closed: boolean) => {
  if (tag !== "div" && !customElements.get(tag)) {
    customElements.define(tag, class extends HTMLElement {});
  }

  const root = host.attachShadow({ mode: closed ? "closed" : "open" });
  copyPageStyles(root);
  return root;
};

const ShadowHost: FC<Props> = ({
  tag,
  className = "",
  config: { closed, late },
  label,
  slotted,
  children,
}) => {
  const host = useRef<HTMLElement>(null);
  const root = useRef<ShadowRoot | null>(null);
  const [container, setContainer] = useState<ShadowRoot | null>(null);

  useEffect(() => {
    const mount = () => {
      root.current ??= attach(host.current!, tag, closed);
      setContainer(root.current);
    };

    if (!late) return mount();
    const timeout = setTimeout(mount, SHADOW_LATE_MS);
    return () => clearTimeout(timeout);
  }, [tag, closed, late]);

  return (
    <>
      {/* `grid` stretches the content as if there was no host */}
      {createElement(
        tag,
        {
          ref: host,
          className: `grid ${className}`,
          label,
        },
        slotted
      )}
      {container && createPortal(children, container)}
    </>
  );
};

/** A root cannot be detached: another config needs another host */
export const Shadow: FC<Props> = (props) => (
  <ShadowHost
    key={`${props.tag}:${props.config.closed}:${props.config.late}`}
    {...props}
  />
);
