"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NotificationCategory, NotificationItem } from "@/type/farmType";
import { NotificationFilterTab, useNotifications } from "@/hook/useNotifications";
import { Icon, IconName } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";

const CATEGORY_META: Record<
  NotificationCategory,
  { label: string; icon: IconName; iconBoxClass: string }
> = {
  shipping: {
    label: "ขนส่งรถแอร์",
    icon: "truck",
    iconBoxClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  receipt: {
    label: "บิล & ชำระเงิน",
    icon: "receipt",
    iconBoxClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  auction: {
    label: "ห้องประมูล",
    icon: "gavel",
    iconBoxClass: "bg-slate-100 text-slate-800 border-slate-200",
  },
  live: {
    label: "ถ่ายทอดสด",
    icon: "radio",
    iconBoxClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
  system: {
    label: "ประกาศฟาร์ม",
    icon: "shield",
    iconBoxClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
};

const FILTER_TABS: { id: NotificationFilterTab; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "unread", label: "ยังไม่อ่าน" },
  { id: "shipping", label: "ขนส่ง" },
  { id: "receipt", label: "ใบเสร็จ" },
  { id: "auction", label: "ประมูล/ไลฟ์" },
];

export interface NotificationPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReceipts?: () => void;
  onOpenTracking?: (trackingId?: string) => void;
  notificationHook: ReturnType<typeof useNotifications>;
}

export const NotificationPopover: React.FC<NotificationPopoverProps> = ({
  isOpen,
  onClose,
  onOpenReceipts,
  onOpenTracking,
  notificationHook,
}) => {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);

  const {
    notifications,
    unreadCount,
    isAuthenticated,
    filterTab,
    setFilterTab,
    markAsRead,
    markAllAsRead,
    dismissNotification,
  } = notificationHook;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-notification-trigger='true']")) return;
      if (panelRef.current && !panelRef.current.contains(target)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const visibleList = notifications.filter((item) => {
    if (filterTab === "all") return true;
    if (filterTab === "unread") return !item.isRead;
    if (filterTab === "auction") {
      return item.category === "auction" || item.category === "live";
    }
    return item.category === filterTab;
  });

  const handleSelectItem = (item: NotificationItem) => {
    markAsRead(item.id);

    if (item.actionType === "tracking") {
      onClose();
      onOpenTracking?.(item.actionTarget);
      return;
    }

    if (item.actionType === "receipt") {
      onClose();
      onOpenReceipts?.();
      return;
    }

    if (item.actionType === "link" && item.actionTarget) {
      onClose();
      router.push(item.actionTarget);
    }
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="ศูนย์การแจ้งเตือน"
      className="fixed inset-x-3 top-16 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-xl z-50 overflow-hidden flex flex-col max-h-[80vh]"
    >
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-white">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900">การแจ้งเตือน</span>
          {unreadCount > 0 && (
            <Badge variant="danger" size="sm">
              ใหม่ {unreadCount}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="text-[11px] font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
            >
              อ่านทั้งหมดแล้ว
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดการแจ้งเตือน"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Icon name="close" size={15} />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center gap-1 overflow-x-auto">
        {FILTER_TABS.map((tab) => {
          const active = filterTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Guest Banner */}
      {!isAuthenticated && (
        <div className="px-4 py-2.5 bg-amber-50/80 border-b border-amber-200/70 flex items-center justify-between gap-2 text-[11px]">
          <span className="text-amber-900">
            เข้าสู่ระบบเพื่อรับแจ้งเตือนสถานะรถขนส่งและบิลของคุณ
          </span>
          <Link
            href="/login"
            onClick={onClose}
            className="shrink-0 font-semibold text-amber-800 underline hover:text-amber-950"
          >
            เข้าสู่ระบบ
          </Link>
        </div>
      )}

      {/* Notification List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[380px]">
        {visibleList.length === 0 ? (
          <div className="py-12 px-6 text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Icon name="bell" size={18} />
            </div>
            <p className="text-xs font-semibold text-slate-700">ไม่มีรายการแจ้งเตือน</p>
            <p className="text-[11px] text-slate-400">
              เมื่อมีความเคลื่อนไหวของคำสั่งซื้อหรือรถขนส่ง ระบบจะแจ้งเตือนที่นี่
            </p>
          </div>
        ) : (
          visibleList.map((item) => {
            const meta = CATEGORY_META[item.category];
            return (
              <div
                key={item.id}
                className={`relative group px-4 py-3 transition-colors ${
                  item.isRead
                    ? "bg-white hover:bg-slate-50"
                    : "bg-amber-50/40 hover:bg-amber-50/70"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Category Icon */}
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${meta.iconBoxClass}`}
                  >
                    <Icon name={meta.icon} size={15} />
                  </div>

                  {/* Content */}
                  <div
                    onClick={() => handleSelectItem(item)}
                    className="flex-1 min-w-0 cursor-pointer space-y-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-xs leading-snug ${
                          item.isRead
                            ? "font-semibold text-slate-800"
                            : "font-bold text-slate-900"
                        }`}
                      >
                        {item.title}
                      </span>
                      {!item.isRead && (
                        <span
                          className="w-2 h-2 rounded-full bg-rose-600 shrink-0 mt-1"
                          aria-label="ยังไม่อ่าน"
                        />
                      )}
                    </div>

                    <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
                      {item.message}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[10px] text-slate-400">
                        {meta.label} • {item.createdAt}
                      </span>

                      {item.actionLabel && (
                        <span className="text-[11px] font-semibold text-amber-700 inline-flex items-center gap-0.5 group-hover:underline">
                          <span>{item.actionLabel}</span>
                          <Icon name="arrowRight" size={12} />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Dismiss Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      dismissNotification(item.id);
                    }}
                    title="ลบการแจ้งเตือนนี้"
                    aria-label="ลบการแจ้งเตือนนี้"
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-opacity cursor-pointer"
                  >
                    <Icon name="trash" size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
