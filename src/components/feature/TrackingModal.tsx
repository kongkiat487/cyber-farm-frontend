"use client";

import React from "react";
import Link from "next/link";
import { TrackingOrder } from "@/type/farmType";
import { useTracking } from "@/hook/useTracking";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const STATUS_META: Record<
  TrackingOrder["status"],
  { label: string; variant: "success" | "warning" | "primary"; step: 1 | 2 | 3 }
> = {
  "เตรียมจัดส่ง": { label: "เตรียมจัดส่ง", variant: "primary", step: 1 },
  "กำลังขนส่ง (รถแอร์)": { label: "กำลังขนส่ง (รถแอร์)", variant: "warning", step: 2 },
  "จัดส่งแล้ว": { label: "จัดส่งแล้ว", variant: "success", step: 3 },
};

export interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrackingId?: string;
  onOpenReceipt?: () => void;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({
  isOpen,
  onClose,
  initialTrackingId,
  onOpenReceipt,
}) => {
  const {
    trackings,
    isAuthenticated,
    isAdmin,
    customerGroups,
    activeCustomerGroup,
    selectedCustomerCode,
    setSelectedCustomerCode,
    filteredTrackings,
    selectedTracking,
    setSelectedTrackingId,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    copiedNotice,
    handleCopyTrackingId,
  } = useTracking(isOpen, initialTrackingId);

  const currentStep = selectedTracking ? STATUS_META[selectedTracking.status].step : 1;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="5xl"
      headerBadge={
        <Badge variant="warning" size="sm">
          Live Tracking
        </Badge>
      }
      title="ติดตามสถานะการขนส่งรถตู้ควบคุมอุณหภูมิ"
      footer={
        isAuthenticated && selectedTracking ? (
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyTrackingId(selectedTracking.trackingId)}
              >
                <Icon name="copy" size={14} />
                <span>
                  {copiedNotice === selectedTracking.trackingId
                    ? "คัดลอกแล้ว"
                    : "คัดลอกเลขพัสดุ"}
                </span>
              </Button>

              {selectedTracking.receiptNo && onOpenReceipt && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onClose();
                    onOpenReceipt();
                  }}
                >
                  <Icon name="receipt" size={14} />
                  <span>ดูใบเสร็จ {selectedTracking.receiptNo}</span>
                </Button>
              )}
            </div>

            <Button variant="primary" size="sm" onClick={onClose}>
              <span>ปิดหน้าต่าง</span>
            </Button>
          </div>
        ) : null
      }
    >
      <div className="p-4 sm:p-6 bg-slate-50/70">
        {!isLoading && !isAuthenticated ? (
          <div className="py-12 px-6 text-center rounded-2xl bg-white border border-slate-200 max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto">
              <Icon name="lock" size={22} />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                กรุณาเข้าสู่ระบบเพื่อดูรายการจัดส่งของคุณ
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                เพื่อความเป็นส่วนตัวของข้อมูลที่อยู่จัดส่งและหมายเลขโทรศัพท์คนขับ ระบบจะแสดงเฉพาะรายการขนส่งภายใต้บัญชีสมาชิกของคุณเท่านั้น
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <Link
                href="/login"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                เข้าสู่ระบบ
              </Link>
              <Link
                href="/register"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors"
              >
                สมัครสมาชิกฟรี
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Customer Switcher, Search, Filter & Shipment List */}
            <aside className="lg:col-span-4 space-y-3">
              {/* Customer Context / Admin Switcher */}
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2.5">
                {isAdmin ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                        <Icon name="user" size={13} className="text-slate-500" />
                        <span>เลือกดูพัสดุตามลูกค้า (Admin)</span>
                      </span>
                    </div>

                    <select
                      value={selectedCustomerCode}
                      onChange={(e) => setSelectedCustomerCode(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    >
                      <option value="all">
                        ลูกค้าทั้งหมด ({trackings.length} พัสดุ • {customerGroups.length} ราย)
                      </option>
                      {customerGroups.map((cust) => (
                        <option key={cust.memberCode} value={cust.memberCode}>
                          {cust.recipientName} ({cust.memberCode}) — {cust.shipmentCount} รายการ
                        </option>
                      ))}
                    </select>
                  </>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                      <Icon name="truck" size={13} className="text-slate-500" />
                      <span>รายการจัดส่งของฉัน</span>
                    </span>
                    <Badge variant="success" size="sm">
                      บัญชีส่วนตัว
                    </Badge>
                  </div>
                )}

                {activeCustomerGroup && (
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 truncate">
                        {activeCustomerGroup.recipientName}
                      </span>
                      <span className="font-mono text-slate-500 shrink-0">
                        {activeCustomerGroup.memberCode}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-200 text-center">
                      <div>
                        <span className="text-slate-400 block text-[10px]">ทั้งหมด</span>
                        <span className="font-bold text-slate-900">
                          {activeCustomerGroup.shipmentCount} รายการ
                        </span>
                      </div>
                      <div className="border-x border-slate-200">
                        <span className="text-slate-400 block text-[10px]">กำลังส่ง</span>
                        <span className="font-bold text-amber-700">
                          {activeCustomerGroup.inTransitCount} รายการ
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">ส่งถึงแล้ว</span>
                        <span className="font-bold text-emerald-700">
                          {activeCustomerGroup.deliveredCount} รายการ
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Search & Status Filters */}
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2.5">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Icon name="search" size={14} />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isAdmin
                        ? "ค้นหาเลข CY, ORD, ชื่อลูกค้า..."
                        : "ค้นหาเลข CY, ORD, รายการสินค้า..."
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap gap-1 text-[11px]">
                  {(
                    [
                      { id: "all", label: "ทั้งหมด" },
                      { id: "เตรียมจัดส่ง", label: "เตรียมจัดส่ง" },
                      { id: "กำลังขนส่ง (รถแอร์)", label: "กำลังขนส่ง" },
                      { id: "จัดส่งแล้ว", label: "จัดส่งแล้ว" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className={`px-2 py-1 rounded-md border font-medium transition-colors cursor-pointer ${
                        statusFilter === tab.id
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shipment Cards List */}
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-0.5">
                {isLoading ? (
                  <div className="p-6 text-center text-xs text-slate-500 bg-white rounded-xl border border-slate-200">
                    กำลังโหลดข้อมูลการขนส่ง...
                  </div>
                ) : filteredTrackings.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500 bg-white rounded-xl border border-slate-200">
                    ไม่พบรายการจัดส่งที่ตรงกับเงื่อนไข
                  </div>
                ) : (
                  filteredTrackings.map((item) => {
                    const active = selectedTracking?.trackingId === item.trackingId;
                    const meta = STATUS_META[item.status];
                    return (
                      <button
                        key={item.trackingId}
                        type="button"
                        onClick={() => setSelectedTrackingId(item.trackingId)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                          active
                            ? "bg-amber-50/70 border-amber-400 ring-1 ring-amber-300"
                            : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {item.trackingId}
                          </span>
                          <Badge variant={meta.variant} size="sm">
                            {meta.label}
                          </Badge>
                        </div>

                        <div className="text-xs font-medium text-slate-800 line-clamp-1">
                          {item.itemDescription}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                          <span className="truncate">{item.recipientName}</span>
                          <span className="shrink-0 font-medium text-amber-700">
                            {item.vanTemp}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Column: Selected Shipment Detail & Telemetry */}
            <section className="lg:col-span-8">
              {!selectedTracking ? (
                <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                  เลือกรายการพัสดุทางด้านซ้ายเพื่อดูรายละเอียดสถานะรถขนส่ง
                </div>
              ) : (
                <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
                  {/* Top Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-slate-500">หมายเลขพัสดุ</span>
                        <span className="font-mono text-lg font-bold text-amber-700">
                          {selectedTracking.trackingId}
                        </span>
                        {selectedTracking.orderRef && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">
                            อ้างอิง {selectedTracking.orderRef}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {selectedTracking.itemDescription}
                      </p>
                    </div>

                    <Badge
                      variant={STATUS_META[selectedTracking.status].variant}
                      pulse={selectedTracking.status === "กำลังขนส่ง (รถแอร์)"}
                      size="md"
                    >
                      {selectedTracking.status}
                    </Badge>
                  </div>

                  {/* 3-Step Visual Progress */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div
                      className={`p-3.5 rounded-xl border ${
                        currentStep >= 1
                          ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                          : "bg-slate-50 border-slate-200 text-slate-400"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <Icon name="package" size={16} />
                        <span>1. เตรียมแพ็ก & ตรวจสุขภาพ</span>
                      </div>
                      <p className="text-[11px] mt-1 opacity-80">
                        {selectedTracking.dispatchedAt || "ตรวจสอบอุณหภูมิและความพร้อมก่อนส่ง"}
                      </p>
                    </div>

                    <div
                      className={`p-3.5 rounded-xl border ${
                        currentStep === 2
                          ? "bg-amber-50 border-amber-300 text-amber-900"
                          : currentStep > 2
                          ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                          : "bg-slate-50 border-slate-200 text-slate-400"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <Icon name="truck" size={16} />
                        <span>2. กำลังขนส่ง (รถตู้แอร์)</span>
                      </div>
                      <p className="text-[11px] mt-1 opacity-80">
                        {currentStep >= 2
                          ? selectedTracking.currentLocation || "อยู่ระหว่างเดินทางด้วยรถควบคุมอุณหภูมิ"
                          : "รอรถออกจากศูนย์กระจายพันธุ์"}
                      </p>
                    </div>

                    <div
                      className={`p-3.5 rounded-xl border ${
                        currentStep === 3
                          ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                          : "bg-slate-50 border-slate-200 text-slate-500"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <Icon name="check" size={16} />
                        <span>3. ส่งมอบถึงมือผู้รับ</span>
                      </div>
                      <p className="text-[11px] mt-1 opacity-80">
                        กำหนดถึง: {selectedTracking.estArrival}
                      </p>
                    </div>
                  </div>

                  {/* Telemetry + Route + Recipient & Driver Info */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Climate Sensor Box */}
                    <div className="md:col-span-5 p-4 rounded-xl bg-slate-900 text-white flex flex-col justify-between space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          อุณหภูมิห้องโดยสาร
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-amber-300 font-semibold">
                          Live Sensor
                        </span>
                      </div>

                      <div>
                        <div className="text-3xl font-bold tracking-tight text-white">
                          {selectedTracking.vanTemp}
                        </div>
                        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                          ระบบปรับอากาศคงที่สำหรับสัตว์ปีกและไข่เชื้อ มีน้ำและอากาศหมุนเวียนตลอดเส้นทาง
                        </p>
                      </div>

                      {selectedTracking.currentLocation && (
                        <div className="pt-2.5 border-t border-white/10 text-[11px] text-slate-300 flex items-start gap-1.5">
                          <Icon name="mapPin" size={14} className="text-amber-400 mt-0.5" />
                          <span>ตำแหน่งล่าสุด: {selectedTracking.currentLocation}</span>
                        </div>
                      )}
                    </div>

                    {/* Recipient, Route & Driver Details */}
                    <div className="md:col-span-7 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-200">
                        <div>
                          <span className="text-[11px] text-slate-400 block">ผู้รับสินค้า</span>
                          <span className="font-bold text-slate-900 block mt-0.5">
                            {selectedTracking.recipientName}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            โทร. {selectedTracking.recipientPhone} ({selectedTracking.memberCode})
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-slate-400 block">คนขับ & รถขนส่ง</span>
                          <span className="font-semibold text-slate-900 block mt-0.5">
                            {selectedTracking.driverName || "ทีมขนส่งมาตรฐาน Cyber Farm"}
                          </span>
                          <span className="text-[11px] text-slate-500 block">
                            {selectedTracking.vehiclePlate || "รถตู้ควบคุมอุณหภูมิ"}
                            {selectedTracking.driverPhone ? ` • ${selectedTracking.driverPhone}` : ""}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <span className="text-[11px] text-slate-400 w-16 shrink-0">ต้นทาง:</span>
                          <span className="text-slate-700 font-medium">{selectedTracking.origin}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-[11px] text-slate-400 w-16 shrink-0">ปลายทาง:</span>
                          <span className="text-slate-900 font-semibold">
                            {selectedTracking.destination}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </Modal>
  );
};
