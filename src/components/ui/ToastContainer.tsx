"use client";

import React, { useEffect, useState } from "react";
import { dismissToast, subscribeToasts, ToastItem, ToastVariant } from "@/utils/toast";
import { Icon, IconName } from "./Icon";

const VARIANT_STYLES: Record<
  ToastVariant,
  { icon: IconName; iconWrap: string; accentBorder: string }
> = {
  success: {
    icon: "check",
    iconWrap: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accentBorder: "border-l-4 border-l-emerald-600",
  },
  info: {
    icon: "info",
    iconWrap: "bg-slate-100 text-slate-700 border-slate-200",
    accentBorder: "border-l-4 border-l-slate-700",
  },
  warning: {
    icon: "bolt",
    iconWrap: "bg-amber-50 text-amber-700 border-amber-200",
    accentBorder: "border-l-4 border-l-amber-600",
  },
  error: {
    icon: "info",
    iconWrap: "bg-rose-50 text-rose-700 border-rose-200",
    accentBorder: "border-l-4 border-l-rose-600",
  },
};

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    return subscribeToasts(setToasts);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-20 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none print:hidden"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((item) => {
        const style = VARIANT_STYLES[item.variant];
        return (
          <div
            key={item.id}
            role="status"
            className={`pointer-events-auto bg-white border border-slate-200 ${style.accentBorder} rounded-xl shadow-lg px-4 py-3 flex items-start gap-3 text-slate-900`}
          >
            <div
              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${style.iconWrap}`}
            >
              <Icon name={style.icon} size={15} />
            </div>

            <div className="flex-1 min-w-0">
              {item.title && (
                <div className="text-xs font-bold text-slate-900 leading-snug">
                  {item.title}
                </div>
              )}
              <div className="text-xs text-slate-600 leading-relaxed break-words">
                {item.message}
              </div>
            </div>

            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              aria-label="ปิดการแจ้งเตือน"
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
