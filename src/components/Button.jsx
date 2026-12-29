import { buttonClass } from "./buttonClasses.js";

export function Button({ variant = "primary", size = "md", className, ...props }) {
  return (
    <a
      className={buttonClass(variant, size, className)}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}
