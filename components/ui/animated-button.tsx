import type { ComponentPropsWithoutRef, ReactNode } from "react";

type CommonProps = { children: ReactNode; wrapped?: boolean };
type LinkProps = ComponentPropsWithoutRef<"a"> & { href: string };
type NativeProps = ComponentPropsWithoutRef<"button"> & { href?: never };

export function AnimatedButton(props: CommonProps & (LinkProps | NativeProps)) {
  const { children, wrapped, ...attributes } = props;
  const label = <span className="btn-text">{children}</span>;
  const trailingArrow = (
    <i className={wrapped ? "btn-arrow-right icon-arrow-up-right text-base absolute left-full" : "btn-arrow-right icon-arrow-up-right absolute text-base"} aria-hidden="true" />
  );
  const content = (
    <>
      <i className="icon-arrow-up-right btn-arrow-left text-base" aria-hidden="true" />
      {wrapped ? <span className="btn-content relative">{label}{trailingArrow}</span> : <>{label}{trailingArrow}</>}
    </>
  );

  if (attributes.href !== undefined) return <a {...attributes}>{content}</a>;
  return <button type="button" {...attributes}>{content}</button>;
}
