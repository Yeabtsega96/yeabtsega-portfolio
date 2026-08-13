import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ButtonLinkProps
  extends LinkProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary:
    "bg-(--primary) text-white hover:bg-(--primary-hover)",

  secondary:
    "bg-(--secondary) text-white hover:bg-(--secondary-hover)",

  outline:
    "border border-(--border) text-(--heading) hover:bg-(--surface)",
} as const;

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-base",
  lg: "px-7 py-4 text-lg",
} as const;

export default function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`
        inline-flex items-center justify-center
        rounded-xl
        font-medium
        transition-colors
        duration-200
        ${variants[variant]}
        ${sizes[size]}
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-(--primary)
        focus-visible:ring-offset-2
        ${className}
      `}
    >
      {children}
    </Link>
  );
}