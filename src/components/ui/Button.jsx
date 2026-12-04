import clsx from "clsx";
import { ArrowRight } from "lucide-react";

// Thin wrapper over the template's .tf-btn so new React sections match the
// existing buttons exactly. `variant` maps to the template modifier classes.
const VARIANTS = {
  primary: "",
  white: "style-color-white",
  border: "style-border",
};

export default function Button({
  href,
  children,
  variant = "primary",
  big = true,
  icon = true,
  className,
  ...rest
}) {
  return (
    <a
      href={href}
      className={clsx("tf-btn", big && "style-big", VARIANTS[variant], className)}
      {...rest}
    >
      <span className="text-btn">{children}</span>
      {icon && <ArrowRight className="icon-btn" size={18} aria-hidden="true" />}
    </a>
  );
}
