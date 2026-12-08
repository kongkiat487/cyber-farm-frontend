import React from "react";
import { Badge } from "@/components/ui/Badge";

export interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeVariant?: "primary" | "warning" | "danger" | "success" | "neutral" | "dark";
  active?: boolean;
  onClick?: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  icon,
  title,
  subtitle,
  badge,
  badgeVariant = "warning",
  active = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative p-4 rounded-xl border transition-colors cursor-pointer bg-white hover:bg-slate-50 hover:border-slate-300 ${
        active ? "border-amber-400 bg-amber-50/40" : "border-slate-200"
      }`}
    >
      {badge && (
        <div className="absolute top-3 right-3">
          <Badge variant={badgeVariant} size="sm">
            {badge}
          </Badge>
        </div>
      )}

      <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-3">
        {icon}
      </div>
      <div className="font-semibold text-sm text-slate-900 leading-snug">
        {title}
      </div>
      {subtitle && (
        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
          {subtitle}
        </div>
      )}
    </div>
  );
};
