"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hook/useCart";
import { useNotifications } from "@/hook/useNotifications";
import { NotificationPopover } from "./NotificationPopover";
import { Icon } from "@/components/ui/Icon";
import { CART_LANDED_EVENT } from "@/utils/flyToCart";

const ROUTE_TITLES: Record<string, string> = {
  "/": "ภาพรวมตลาดกลางฟาร์ม",
  "/chickens": "ไก่ชนมีชีวิตพร้อมขาย",
  "/eggs": "ไข่เชื้อพร้อมเพาะสายเลือดแชมป์",
  "/equipments": "อุปกรณ์ & เวชภัณฑ์มาตรฐานฟาร์ม",
  "/auctions": "ห้องประมูลสดออนไลน์",
  "/live": "ถ่ายทอดสดสนามชน & คลิปเตะเป้า",
  "/cart": "ตะกร้าสินค้าและการสั่งซื้อ",
};

export interface HeaderNavProps {
  cartCount?: number;
  notificationCount?: number;
  onOpenSidebar?: () => void;
  onOpenReceipts?: () => void;
  onOpenTracking?: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  cartCount,
  notificationCount,
  onOpenSidebar,
  onOpenReceipts,
  onOpenTracking,
}) => {
  const pathname = usePathname();
  const { cartCount: sharedCartCount } = useCart();
  const notificationHook = useNotifications();
  const displayCartCount = cartCount ?? sharedCartCount;
  const displayNotificationCount = notificationCount ?? notificationHook.unreadCount;
  const pageTitle = ROUTE_TITLES[pathname] || "CYBER GAMECOCK";
  const [cartPop, setCartPop] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  useEffect(() => {
    let resetTimer: number | undefined;
    const handleLanded = () => {
      setCartPop(true);
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        setCartPop(false);
      }, 320);
    };
    window.addEventListener(CART_LANDED_EVENT, handleLanded);
    return () => {
      window.removeEventListener(CART_LANDED_EVENT, handleLanded);
      if (resetTimer) window.clearTimeout(resetTimer);
    };
  }, []);

  return (
    <header className="w-full h-16 bg-white border-b border-slate-200 sticky top-0 z-30 shrink-0 print:hidden">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Mobile Drawer Button + Page Context */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
            aria-label="เปิดเมนู"
          >
            <Icon name="menu" size={18} />
          </button>

          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              {pageTitle}
            </h2>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              มาตรฐานฟาร์มระดับประเทศ (TOR Certified) • จัดส่งรถตู้ควบคุมอุณหภูมิ
            </p>
          </div>
        </div>

        {/* Right: Clean Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs shrink-0">
          <button
            type="button"
            onClick={onOpenTracking}
            aria-label="ติดตามขนส่ง"
            className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
          >
            <Icon name="truck" size={16} className="text-slate-500" />
            <span className="hidden sm:inline">ติดตามขนส่ง</span>
          </button>

          <button
            type="button"
            onClick={onOpenReceipts}
            aria-label="ใบเสร็จ"
            className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
          >
            <Icon name="receipt" size={16} className="text-slate-500" />
            <span className="hidden md:inline">ใบเสร็จ</span>
          </button>

          <div className="relative">
            <button
              type="button"
              data-notification-trigger="true"
              onClick={() => setNotificationOpen((prev) => !prev)}
              aria-expanded={notificationOpen}
              className={`relative p-2 rounded-lg border transition-colors cursor-pointer ${
                notificationOpen
                  ? "border-amber-400 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
              }`}
              aria-label="การแจ้งเตือน"
            >
              <Icon name="bell" size={16} />
              {displayNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-rose-600 text-white rounded-full text-[10px] flex items-center justify-center font-semibold">
                  {displayNotificationCount > 9 ? "9+" : displayNotificationCount}
                </span>
              )}
            </button>

            <NotificationPopover
              isOpen={notificationOpen}
              onClose={() => setNotificationOpen(false)}
              onOpenReceipts={onOpenReceipts}
              onOpenTracking={onOpenTracking}
              notificationHook={notificationHook}
            />
          </div>

          <Link
            href="/cart"
            data-cart-target="true"
            aria-label="ตะกร้าสินค้า"
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg font-semibold transition-all duration-200 ${
              cartPop ? "scale-110 ring-2 ring-amber-400" : "scale-100"
            } ${
              pathname === "/cart"
                ? "bg-amber-600 text-white"
                : "bg-slate-900 hover:bg-slate-800 text-white"
            }`}
          >
            <Icon name="cart" size={15} />
            <span className="hidden sm:inline">ตะกร้า</span>
            <span className="bg-amber-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold leading-none border border-white/20">
              {displayCartCount}
            </span>
          </Link>

          <Link
            href="/login"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium transition-colors"
          >
            <Icon name="user" size={15} className="text-slate-600" />
            <span>สมาชิก</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
