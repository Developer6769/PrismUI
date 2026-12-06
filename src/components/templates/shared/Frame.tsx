import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn";

/** Every template renders inside a container so it can respond to the preview width, not the window width.
 *  The wrapper is the query container; `className` styles the inner element, which may itself use @-variants. */
export function Frame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className="@container w-full overflow-hidden">
      <div className={cn("font-sans text-sm leading-6", className)} {...props} />
    </div>
  );
}
