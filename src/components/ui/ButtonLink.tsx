import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { buttonClass } from "../../classes/buttonClass";
import { type ButtonVariant } from "../../classes/ButtonVariant";

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
