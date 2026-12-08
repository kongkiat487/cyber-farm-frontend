import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "warning" | "danger" | "success" | "neutral" | "dark";
  size?: "sm" | "md";
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "neutral",
  size = "md",
  pulse = false,
  className = "",
  children,
  ...props
}) => {
  const variantStyles = {
    primary: "bg-slate-100 text-slate-700 border-slate-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200 font-semibold",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    neutral: "bg-slate-100 text-slate-600 border-slate-200",
    dark: "bg-slate-900 text-white border-slate-800",
  }[variant];

  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5",
    md: "text-xs px-2.5 py-1",
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium ${variantStyles} ${sizeStyles} ${className}`.trim()}
      {...props}
    >
      {pulse && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
};
