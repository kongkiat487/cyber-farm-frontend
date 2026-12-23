import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-5 text-slate-500 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p suppressHydrationWarning>© 2026 CYBER GAMECOCK FARM. สงวนลิขสิทธิ์ทั้งหมด</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-slate-900 transition-colors">
            นโยบายความเป็นส่วนตัว
          </a>
          <a href="#" className="hover:text-slate-900 transition-colors">
            เงื่อนไขการให้บริการ
          </a>
        </div>
      </div>
    </footer>
  );
};
