"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hook/useCart";
import { Icon } from "@/components/ui/Icon";

const ROUTE_TITLES: Record<string, string> = {
  "/": "ภาพรวมตลาดกลางฟาร์ม",
  "/chickens": "ไก่ชนมีชีวิตพร้อมขาย",
  "/eggs": "ไข่เชื้อพร้อมเพาะสายเลือดแชมป์",
  "/equipments": "อุปกรณ์ & เวชภัณฑ์มาตรฐานฟาร์ม",
  "/auctions": "ห้องประมูลสดออนไลน์",
  "/live": "ถ่ายทอดสดสนามชน & คลิปเตะเป้า",
};

export interface HeaderNavProps {
  cartCount?: number;
  notificationCount?: number;
  onOpenSidebar?: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  cartCount,
  notificationCount = 2,
  onOpenSidebar,
}) => {
  const pathname = usePathname();
  const { cartCount: sharedCartCount } = useCart();
  const displayCartCount = cartCount ?? sharedCartCount;
  const pageTitle = ROUTE_TITLES[pathname] || "CYBER GAMECOCK";

  return (
    <header className="w-full h-16 bg-white border-b border-slate-200 sticky top-0 z-30 shrink-0">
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
        <div className="flex items-center gap-2 text-xs shrink-0">
          <Link
            href="/#tracking"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors"
          >
            <Icon name="truck" size={15} className="text-slate-500" />
            <span>ติดตามขนส่ง</span>
          </Link>

          <button
            type="button"
            onClick={() => alert("ระบบดูใบเสร็จอิเล็กทรอนิกส์จะแสดงรายการคำสั่งซื้อของคุณหลังเข้าสู่ระบบ")}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
          >
            <Icon name="receipt" size={15} className="text-slate-500" />
            <span>ใบเสร็จ</span>
          </button>

          <button
            type="button"
            className="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer"
            aria-label="การแจ้งเตือน"
          >
            <Icon name="bell" size={16} />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white rounded-full text-[10px] flex items-center justify-center font-semibold">
                {notificationCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors cursor-pointer"
          >
            <Icon name="cart" size={15} />
            <span>ตะกร้า</span>
            <span className="ml-0.5 bg-amber-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold leading-none">
              {displayCartCount}
            </span>
          </button>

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
