import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "outline" | "amber" | "dark";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-1.5 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none rounded-lg cursor-pointer";

    const variantStyles = {
      primary: "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-400",
      secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200 focus:ring-slate-300 border border-slate-200",
      danger: "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-400",
      outline: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-300",
      amber: "bg-amber-600 text-white font-semibold hover:bg-amber-700 focus:ring-amber-400",
      dark: "bg-slate-900 text-white border border-slate-800 hover:bg-slate-800 focus:ring-slate-400",
    }[variant];

    const sizeStyles = {
      sm: "text-xs px-3 py-1.5",
      md: "text-sm px-4 py-2",
      lg: "text-sm px-5 py-2.5",
    }[size];

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`.trim()}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
