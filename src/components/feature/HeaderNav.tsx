"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hook/useCart";

interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  highlight?: boolean;
}

const navItems: NavItem[] = [
  { id: "home", label: "หน้าแรก", icon: "🏠", href: "/" },
  { id: "chickens", label: "ไก่ชนมีชีวิต", icon: "🐓", href: "/chickens" },
  { id: "eggs", label: "ไข่เชื้อพร้อมเพาะ", icon: "🥚", href: "/eggs" },
  { id: "equipments", label: "อุปกรณ์ & เวชภัณฑ์", icon: "💊", href: "/equipments" },
  { id: "auctions", label: "ประมูล", icon: "🔨", href: "/auctions" },
  { id: "live", label: "ถ่ายทอดสด", icon: "🔴", href: "/live", highlight: true },
];

export interface HeaderNavProps {
  cartCount?: number;
  notificationCount?: number;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  cartCount,
  notificationCount = 2,
}) => {
  const pathname = usePathname();
  const { cartCount: sharedCartCount } = useCart();
  const displayCartCount = cartCount ?? sharedCartCount;

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="w-full bg-[#111827] text-white border-b border-gray-800 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner shadow-amber-500/20">
            🐓
          </div>
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-wide text-white flex items-center gap-1.5">
              <span>CYBER</span>
              <span className="text-amber-400">GAMECOCK</span>
            </div>
            <div className="text-[10px] text-amber-400/90 font-light tracking-wide">
              ฟาร์มมาตรฐานสากล
            </div>
          </div>
        </Link>

        {/* Center Nav tabs (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="เมนูหลัก">
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center justify-center px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? "bg-gray-800 text-amber-400 border border-amber-500/40 shadow-sm"
                    : "text-gray-300 hover:text-white hover:bg-gray-800/60 border border-transparent"
                }`}
              >
                <span className={`text-base ${item.highlight ? "animate-pulse" : ""}`}>
                  {item.icon}
                </span>
                <span className="mt-0.5 text-[11px] whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action buttons */}
        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/login"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 hover:text-amber-400 border border-gray-700 text-gray-200 transition-colors"
          >
            <span>👤</span>
            <span>เข้าสู่ระบบ / สมาชิก</span>
          </Link>
          <button
            type="button"
            onClick={() => alert("ระบบดูใบเสร็จอิเล็กทรอนิกส์จะแสดงรายการคำสั่งซื้อของคุณหลังเข้าสู่ระบบ")}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-gray-300 border border-gray-700/60 cursor-pointer"
          >
            <span>📄</span>
            <span>ใบเสร็จ</span>
          </button>
          <Link
            href="/#tracking"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-800/60 hover:bg-gray-800 hover:text-amber-300 text-gray-300 border border-gray-700/60 transition-colors"
          >
            <span>💬</span>
            <span>ติดตามขนส่ง</span>
          </Link>

          {/* Notifications */}
          <button
            type="button"
            className="relative p-2 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-gray-300 border border-gray-700/60 cursor-pointer"
            aria-label="การแจ้งเตือน"
          >
            <span>🔔</span>
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-semibold shadow-md shadow-amber-500/20 transition-all cursor-pointer"
          >
            <span>🛒</span>
            <span>ตะกร้า</span>
            <span className="ml-1 bg-black text-amber-400 px-1.5 py-0.2 rounded-full text-[10px] font-bold">
              {displayCartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Scrollable Nav */}
      <nav
        className="flex lg:hidden items-center gap-1.5 px-4 py-2 border-t border-gray-800/80 overflow-x-auto bg-[#0e1422]"
        aria-label="เมนูหลักมือถือ"
      >
        {navItems.map((item) => {
          const active = isActiveRoute(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
                active
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  : "text-gray-300 hover:text-white bg-gray-800/40 border border-gray-800"
              }`}
            >
              <span className={item.highlight ? "animate-pulse" : ""}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
};
