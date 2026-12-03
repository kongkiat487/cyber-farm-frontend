"use client";

import React from "react";
import { TopBar } from "./TopBar";
import { HeaderNav } from "./HeaderNav";
import { Footer } from "./Footer";

export interface PageShellProps {
  children: React.ReactNode;
  cartCount?: number;
  notificationCount?: number;
  toastMessage?: string | null;
}

export const PageShell: React.FC<PageShellProps> = ({
  children,
  cartCount,
  notificationCount = 2,
  toastMessage,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100 font-sans selection:bg-amber-500 selection:text-black">
      <TopBar />
      <HeaderNav cartCount={cartCount} notificationCount={notificationCount} />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600/95 backdrop-blur-md text-white text-xs font-semibold px-4 py-3 rounded-xl border border-emerald-400/50 shadow-2xl flex items-center gap-2">
          <span>✅</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10 pb-16">
        {children}
      </main>

      <Footer />
    </div>
  );
};
