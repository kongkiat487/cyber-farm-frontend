"use client";

import React, { useState } from "react";
import { SidebarNav } from "./SidebarNav";
import { HeaderNav } from "./HeaderNav";
import { Footer } from "./Footer";
import { ReceiptModal } from "./ReceiptModal";
import { TrackingModal } from "./TrackingModal";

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
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [activeTrackingId, setActiveTrackingId] = useState<string | undefined>(undefined);

  const handleOpenTracking = (trackingId?: string) => {
    setActiveTrackingId(trackingId);
    setTrackingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans selection:bg-amber-200 selection:text-slate-900">
      {/* Left Sidebar Navigation */}
      <SidebarNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Right Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <HeaderNav
          cartCount={cartCount}
          notificationCount={notificationCount}
          onOpenSidebar={() => setMobileMenuOpen(true)}
          onOpenReceipts={() => setReceiptModalOpen(true)}
          onOpenTracking={() => handleOpenTracking(undefined)}
        />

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
        onOpenTracking={handleOpenTracking}
      />

      {/* Live Shipment Tracking Popup Modal */}
      <TrackingModal
        isOpen={trackingModalOpen}
        onClose={() => setTrackingModalOpen(false)}
        initialTrackingId={activeTrackingId}
        onOpenReceipt={() => setReceiptModalOpen(true)}
      />
    </div>
  );
};
