import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const BASE =
  "inline-flex items-center justify-center font-nav font-medium uppercase tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-[10px] min-h-[44px]";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary-dark text-white hover:bg-primary",
  outline:
    "border border-primary-dark text-primary-dark hover:bg-primary hover:text-white",
  ghost: "text-primary hover:bg-primary/10",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[14px]",
  md: "px-6 py-3 text-[16px]",
  lg: "px-8 py-4 text-[17px]",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[BASE, VARIANTS[variant], SIZES[size], className].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={[BASE, VARIANTS[variant], SIZES[size], className].join(" ")}
      {...props}
    >
      {children}
    </a>
  );
}
