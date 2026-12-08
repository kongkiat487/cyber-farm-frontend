import React from "react";
import Link from "next/link";
import { CategoryItem } from "@/type/farmType";
import { Icon, IconName } from "@/components/ui/Icon";

interface CategorySectionProps {
  categories?: CategoryItem[];
}

const ICON_BY_ID: Record<string, IconName> = {
  "live-chicken": "rooster",
  eggs: "egg",
  "live-stream": "radio",
  auctions: "gavel",
  medical: "pill",
  bloodline: "gitBranch",
};

const defaultCategories: CategoryItem[] = [
  {
    id: "live-chicken",
    name: "ไก่ชนมีชีวิต",
    subtitle: "คลิปเตะเป้าและสายเลือด",
    icon: "rooster",
    badge: "6 ตัว",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    href: "/chickens",
  },
  {
    id: "eggs",
    name: "ไข่เชื้อพร้อมเพาะ",
    subtitle: "แพ็กเกจ 1 / 3 / 5 ฟอง",
    icon: "egg",
    badge: "4 คู่ผสม",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    href: "/eggs",
  },
  {
    id: "live-stream",
    name: "ถ่ายทอดสด & บัตร",
    subtitle: "รับชมสด / คลิปย้อนหลัง",
    icon: "radio",
    badge: "LIVE",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    active: true,
    href: "/live",
  },
  {
    id: "auctions",
    name: "ห้องประมูลไก่",
    subtitle: "เฉพาะสมาชิกเท่านั้น",
    icon: "gavel",
    badge: "เปิดประมูล",
    badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
    href: "/auctions",
  },
  {
    id: "medical",
    name: "อุปกรณ์ & เวชภัณฑ์",
    subtitle: "ยาบำรุง วิตามิน นวม",
    icon: "pill",
    badge: "6 รายการ",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    href: "/equipments",
  },
  {
    id: "bloodline",
    name: "ผังสายเลือด",
    subtitle: "พันธุกรรมย้อนหลัง 3 รุ่น",
    icon: "gitBranch",
    badge: "3 รุ่น",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    href: "/#pedigree",
  },
];

export const CategorySection: React.FC<CategorySectionProps> = ({
  categories = defaultCategories,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">
          หมวดหมู่หลักของฟาร์ม
        </h2>
        <Link
          href="/chickens"
          className="text-xs text-slate-600 hover:text-amber-700 font-medium inline-flex items-center gap-1 transition-colors"
        >
          <span>เลือกดูสินค้าทั้งหมด</span>
          <Icon name="arrowRight" size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories.map((cat) => {
          const iconName = ICON_BY_ID[cat.id] || "package";
          return (
            <Link
              key={cat.id}
              href={cat.href || "/"}
              className={`relative block p-4 rounded-xl border transition-colors bg-white hover:bg-slate-50 hover:border-slate-300 ${
                cat.active ? "border-rose-200 bg-rose-50/30" : "border-slate-200"
              }`}
            >
              {cat.badge && (
                <span
                  className={`absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded border ${
                    cat.badgeColor || "bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {cat.badge}
                </span>
              )}

              <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-3">
                <Icon name={iconName} size={18} />
              </div>
              <div className="font-semibold text-sm text-slate-900 leading-snug">
                {cat.name}
              </div>
              <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                {cat.subtitle}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
