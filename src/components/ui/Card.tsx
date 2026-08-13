import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export default function Card({
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        rounded-2xl
        border border-border
        bg-card
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
        motion-reduce:transition-none
        motion-reduce:hover:translate-y-0
        motion-reduce:hover:shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
}
