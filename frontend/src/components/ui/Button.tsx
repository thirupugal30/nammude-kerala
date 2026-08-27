import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const variantClasses: Record<Variant, string> = {
  primary: "bg-coconut-700 text-white hover:bg-coconut-900 shadow-[var(--shadow-soft)]",
  secondary: "bg-cream-100 text-coconut-900 border border-coconut-100 hover:bg-cream-200",
  ghost: "bg-transparent text-coconut-900 hover:bg-coconut-50",
  danger: "bg-danger-500 text-white hover:opacity-90",
};

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }
>(({ variant = "primary", className = "", ...props }, ref) => (
  <button
    ref={ref}
    className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-5 py-2.5 text-sm font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] ${variantClasses[variant]} ${className}`}
    {...props}
  />
));
Button.displayName = "Button";
