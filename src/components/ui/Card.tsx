import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "dark" | "bordered";
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  hoverable = false,
  className = "",
  children,
  ...props
}) => {
  const variantStyles = {
    default: "bg-white border border-slate-200",
    dark: "bg-slate-900 border border-slate-800 text-white",
    bordered: "bg-transparent border border-slate-200",
  }[variant];

  const hoverStyles = hoverable
    ? "transition-colors duration-150 hover:border-slate-300 cursor-pointer"
    : "";

  return (
    <div
      className={`rounded-xl overflow-hidden ${variantStyles} ${hoverStyles} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};
