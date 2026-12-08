import React from "react";
import { Icon } from "@/components/ui/Icon";

export interface HeroBannerProps {
  badgeText?: string;
  title?: React.ReactNode;
  description?: string;
  primaryActionText?: string;
  onPrimaryAction?: () => void;
  secondaryActionText?: string;
  onSecondaryAction?: () => void;
  memberActionText?: string;
  onMemberAction?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  badgeText = "แพลตฟอร์มไก่ชนพันธุ์แท้ มาตรฐาน TOR",
  title = (
    <>
      ศูนย์รวมยอดสายพันธุ์เงินล้าน
      <span className="block text-amber-700 mt-1">
        ผังสายเลือด 3 รุ่น รับรองแท้ 100%
      </span>
    </>
  ),
  description = "ระบบสั่งซื้อครบวงจร ทั้งไก่ชนมีชีวิตพร้อมคลิปเตะเป้า ไข่เชื้อสายเลือดแชมป์พร้อมประกัน และเวชภัณฑ์มาตรฐานฟาร์ม พร้อมจัดส่งด้วยรถตู้ควบคุมอุณหภูมิ",
  primaryActionText = "ชมไก่ชนพร้อมขาย",
  onPrimaryAction,
  secondaryActionText = "จองไข่เชื้อ",
  onSecondaryAction,
  memberActionText = "ห้องประมูลสด",
  onMemberAction,
}) => {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 text-slate-900">
      <div className="max-w-3xl space-y-4">
        {badgeText && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
            <Icon name="shield" size={14} className="text-amber-700" />
            <span>{badgeText}</span>
          </div>
        )}

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-slate-900">
            {title}
          </h1>
          {description && (
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-1">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          {primaryActionText && (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>{primaryActionText}</span>
              <Icon name="arrowRight" size={16} />
            </button>
          )}
          {secondaryActionText && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-medium text-sm border border-slate-200 transition-colors cursor-pointer"
            >
              {secondaryActionText}
            </button>
          )}
          {memberActionText && (
            <button
              type="button"
              onClick={onMemberAction}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <Icon name="gavel" size={15} />
              <span>{memberActionText}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
