import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "accent1"
    | "accent2"
    | "accent3";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const baseStyles = `
  inline-flex items-center justify-center
  rounded-xl
  font-medium
  transition-colors
  duration-200
  disabled:pointer-events-none
  disabled:cursor-not-allowed
  disabled:opacity-50
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-(--primary)
  focus-visible:ring-offset-2
`;

const variants = {
  primary:
    "bg-(--primary) text-white hover:bg-(--primary-hover)",

  secondary:
    "bg-(--secondary) text-white hover:bg-(--secondary-hover)",

  outline:
    "border border-(--border) text-(--heading) hover:bg-(--surface)",

  ghost:
    "text-(--heading) hover:bg-(--surface)",

  accent1:
    "bg-(--accent1) text-(--heading) hover:bg-(--accent1)/70",

  accent2:
    "bg-(--accent2) text-(--heading) hover:bg-(--accent2)/70",

  accent3:
    "bg-(--accent3) text-(--heading) hover:bg-(--accent3)/70",
} as const;

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-base",
  lg: "px-7 py-4 text-lg",
} as const;

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
