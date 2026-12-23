"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, IconName } from "@/components/ui/Icon";

interface SidebarNavItem {
  id: string;
  label: string;
  href: string;
  icon: IconName;
  badge?: string;
}

const primaryNavItems: SidebarNavItem[] = [
  { id: "home", label: "หน้าแรก", href: "/", icon: "home" },
  { id: "chickens", label: "ไก่ชนมีชีวิต", href: "/chickens", icon: "rooster" },
  { id: "eggs", label: "ไข่เชื้อพร้อมเพาะ", href: "/eggs", icon: "egg" },
  { id: "equipments", label: "อุปกรณ์ & เวชภัณฑ์", href: "/equipments", icon: "pill" },
  { id: "auctions", label: "ห้องประมูลสด", href: "/auctions", icon: "gavel" },
  { id: "live", label: "ถ่ายทอดสด", href: "/live", icon: "radio", badge: "LIVE" },
];

const utilityNavItems: SidebarNavItem[] = [
  { id: "pedigree", label: "ผังสายเลือด 3 รุ่น", href: "/#pedigree", icon: "gitBranch" },
  { id: "tracking", label: "ติดตามขนส่งรถแอร์", href: "/#tracking", icon: "truck" },
];

export interface SidebarNavProps {
  isOpen?: boolean;
  onClose?: () => void;
  onOpenReceipts?: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  isOpen = false,
  onClose,
  onOpenReceipts,
}) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderLink = (item: SidebarNavItem) => {
    const active = isActive(item.href);
    return (
      <Link
        key={item.id}
        href={item.href}
        onClick={onClose}
        className={`group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors border ${
          active
            ? "bg-amber-50 text-amber-900 border-amber-200 font-semibold"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-transparent font-medium"
        }`}
      >
        <span className="flex items-center gap-3">
          <Icon
            name={item.icon}
            size={18}
            className={active ? "text-amber-700" : "text-slate-400 group-hover:text-slate-700"}
          />
          <span>{item.label}</span>
        </span>
        {item.badge && (
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  const sidebarBody = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64">
      {/* Brand Header */}
      <div className="h-16 px-4 border-b border-slate-200 flex items-center justify-between shrink-0">
        <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center">
            <Icon name="rooster" size={18} />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight text-slate-900">
              CYBER <span className="text-amber-700">GAMECOCK</span>
            </div>
            <div className="text-[11px] text-slate-500">ฟาร์มมาตรฐาน TOR</div>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            aria-label="ปิดเมนู"
          >
            <Icon name="close" size={18} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            เมนูหลัก
          </div>
          <nav className="space-y-1" aria-label="เมนูหลัก">
            {primaryNavItems.map(renderLink)}
          </nav>
        </div>

        <div className="space-y-1">
          <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            บริการและตรวจสอบ
          </div>
          <nav className="space-y-1" aria-label="บริการและตรวจสอบ">
            <button
              type="button"
              onClick={() => {
                onClose?.();
                onOpenReceipts?.();
              }}
              className="w-full group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors border border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <Icon
                  name="receipt"
                  size={18}
                  className="text-slate-400 group-hover:text-slate-700"
                />
                <span>บิลและใบเสร็จ</span>
              </span>
            </button>
            {utilityNavItems.map(renderLink)}
          </nav>
        </div>
      </div>

      {/* Bottom Member Actions */}
      <div className="p-3 border-t border-slate-200 bg-slate-50 space-y-2 shrink-0">
        <div className="px-1 flex items-center gap-2 text-xs text-slate-600">
          <Icon name="shield" size={14} className="text-emerald-600" />
          <span>รับประกันสายเลือดแท้ 100%</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/login"
            onClick={onClose}
            className="flex items-center justify-center px-3 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors"
          >
            เข้าสู่ระบบ
          </Link>
          <Link
            href="/register"
            onClick={onClose}
            className="flex items-center justify-center px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-xs font-semibold text-white transition-colors"
          >
            สมัครสมาชิก
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block sticky top-0 h-screen shrink-0 z-30 print:hidden">
        {sidebarBody}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full shadow-xl">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
