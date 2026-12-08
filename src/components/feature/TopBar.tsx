import React from "react";
import Link from "next/link";

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-slate-900 text-xs text-slate-200 px-4 sm:px-6 lg:px-8 py-2">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-slate-300">
          สิทธิพิเศษสมาชิกใหม่ รับส่วนลดทันที 5% สำหรับการสั่งซื้อครั้งแรก พร้อมใบรับรองสายเลือด DNA
        </span>
        <div className="flex items-center gap-3 text-[11px]">
          <Link href="/register" className="text-amber-400 hover:underline font-medium">
            สมัครสมาชิกฟรี
          </Link>
          <span className="text-slate-600">|</span>
          <Link href="/login" className="text-slate-200 hover:text-white">
            เข้าสู่ระบบ
          </Link>
        </div>
      </div>
    </div>
  );
};
