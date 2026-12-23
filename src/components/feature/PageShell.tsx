"use client";

import React, { useState } from "react";
import { SidebarNav } from "./SidebarNav";
import { HeaderNav } from "./HeaderNav";
import { Footer } from "./Footer";
import { ReceiptModal } from "./ReceiptModal";
import { Icon } from "@/components/ui/Icon";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans selection:bg-amber-200 selection:text-slate-900">
      {/* Left Sidebar Navigation */}
      <SidebarNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenReceipts={() => setReceiptModalOpen(true)}
      />

      {/* Right Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <HeaderNav
          cartCount={cartCount}
          notificationCount={notificationCount}
          onOpenSidebar={() => setMobileMenuOpen(true)}
          onOpenReceipts={() => setReceiptModalOpen(true)}
        />

        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-xl border border-slate-700 shadow-lg flex items-center gap-2 print:hidden">
            <Icon name="check" size={15} className="text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}

        <main
          className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 pb-14 ${
            receiptModalOpen ? "print:hidden" : "print:p-0 print:max-w-none"
          }`}
        >
          {children}
        </main>

        <Footer />
      </div>

      {/* Electronic Receipt Popup Modal */}
      <ReceiptModal
        isOpen={receiptModalOpen}
        onClose={() => setReceiptModalOpen(false)}
      />
    </div>
  );
};
