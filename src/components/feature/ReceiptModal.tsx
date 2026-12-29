"use client";

import React from "react";
import Link from "next/link";
import { ReceiptOrder } from "@/type/farmType";
import { calculateReceiptSummary, useReceipt } from "@/hook/useReceipt";
import { formatCurrency } from "@/utils/formatNumber";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const STATUS_META: Record<
  ReceiptOrder["status"],
  { label: string; variant: "success" | "warning" | "danger" }
> = {
  paid: { label: "ชำระครบแล้ว", variant: "success" },
  deposit: { label: "ชำระมัดจำ 30%", variant: "warning" },
  pending: { label: "รอชำระเงิน", variant: "danger" },
};

export interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTracking?: (trackingId?: string) => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  onOpenTracking,
}) => {
  const {
    receipts,
    isAuthenticated,
    isAdmin,
    customerGroups,
    activeCustomerGroup,
    selectedCustomerCode,
    setSelectedCustomerCode,
    filteredReceipts,
    selectedReceipt,
    setSelectedReceiptNo,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    summary,
    copiedNotice,
    handlePrint,
    handleCopyReceiptNo,
    handleMarkPaidDemo,
  } = useReceipt(isOpen);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="5xl"
      headerBadge={
        <Badge variant="primary" size="sm">
          E-Receipt
        </Badge>
      }
      title="บิลและใบเสร็จรับเงินอิเล็กทรอนิกส์"
      footer={
        isAuthenticated && selectedReceipt ? (
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyReceiptNo(selectedReceipt.receiptNo)}
              >
                <Icon name="copy" size={14} />
                <span>{copiedNotice ? "คัดลอกแล้ว" : "คัดลอกเลขบิล"}</span>
              </Button>

              {selectedReceipt.trackingId && (
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedReceipt.trackingId;
                    onClose();
                    onOpenTracking?.(targetId);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  <Icon name="truck" size={14} />
                  <span>ติดตามพัสดุ {selectedReceipt.trackingId}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedReceipt.status !== "paid" && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleMarkPaidDemo(selectedReceipt.receiptNo)}
                >
                  <Icon name="check" size={14} />
                  <span>ยืนยันชำระครบ</span>
                </Button>
              )}

              <Button variant="primary" size="sm" onClick={handlePrint}>
                <Icon name="printer" size={14} />
                <span>พิมพ์ใบเสร็จ / PDF</span>
              </Button>
            </div>
          </div>
        ) : null
      }
    >
      <div className="p-4 sm:p-6 bg-slate-50/70 print:p-0 print:bg-white">
        {!isLoading && !isAuthenticated ? (
          <div className="py-12 px-6 text-center rounded-2xl bg-white border border-slate-200 max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto">
              <Icon name="lock" size={22} />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                กรุณาเข้าสู่ระบบเพื่อดูบิลและใบเสร็จของคุณ
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                เพื่อความปลอดภัยและความเป็นส่วนตัวของข้อมูลคำสั่งซื้อ ระบบจะแสดงเฉพาะบิลและใบเสร็จรับเงินภายใต้บัญชีสมาชิกของคุณเท่านั้น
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
            {/* Left Column: Customer Context, Search, Filter & Receipt List */}
            <aside className="lg:col-span-4 space-y-3 print:hidden">
              {/* Customer Header / Admin Switcher */}
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2.5">
                {isAdmin ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                        <Icon name="user" size={13} className="text-slate-500" />
                        <span>เลือกดูบิลตามลูกค้า (Admin)</span>
                      </span>
                    </div>

                    <select
                      value={selectedCustomerCode}
                      onChange={(e) => setSelectedCustomerCode(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    >
                      <option value="all">
                        ลูกค้าทั้งหมด ({receipts.length} บิล • {customerGroups.length} ราย)
                      </option>
                      {customerGroups.map((cust) => (
                        <option key={cust.memberCode} value={cust.memberCode}>
                          {cust.customerName} ({cust.memberCode}) — {cust.billCount} บิล
                        </option>
                      ))}
                    </select>
                  </>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                      <Icon name="user" size={13} className="text-slate-500" />
                      <span>บิลและใบเสร็จของฉัน</span>
                    </span>
                    <Badge variant="success" size="sm">
                      บัญชีส่วนตัว
                    </Badge>
                  </div>
                )}

                {/* Customer Summary Card */}
                {activeCustomerGroup && (
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 truncate">
                        {activeCustomerGroup.customerName}
                      </span>
                      <span className="font-mono text-slate-500 shrink-0">
                        {activeCustomerGroup.memberCode}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-200 text-center">
                      <div>
                        <span className="text-slate-400 block text-[10px]">จำนวนบิล</span>
                        <span className="font-bold text-slate-900">
                          {activeCustomerGroup.billCount} บิล
                        </span>
                      </div>
                      <div className="border-x border-slate-200">
                        <span className="text-slate-400 block text-[10px]">ยอดรวม</span>
                        <span className="font-bold text-slate-900">
                          {formatCurrency(activeCustomerGroup.totalNet)}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">ค้างชำระ</span>
                        <span className="font-bold text-amber-700">
                          {formatCurrency(activeCustomerGroup.totalRemaining)}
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
                        ? "ค้นหาเลขบิล, ORD, ชื่อลูกค้า..."
                        : "ค้นหาเลขบิล, ORD, ชื่อสินค้า..."
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap gap-1 text-[11px]">
                  {(
                    [
                      { id: "all", label: "ทั้งหมด" },
                      { id: "paid", label: "ชำระครบ" },
                      { id: "deposit", label: "มัดจำ 30%" },
                      { id: "pending", label: "รอชำระ" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className={`px-2 py-1 rounded-md border font-medium transition-colors cursor-pointer ${
                        statusFilter === tab.id
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtered Bills List */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-0.5">
                {isLoading ? (
                  [1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-20 rounded-xl bg-white border border-slate-200 animate-pulse"
                    />
                  ))
                ) : filteredReceipts.length === 0 ? (
                  <div className="p-6 text-center rounded-xl bg-white border border-slate-200 text-xs text-slate-500 space-y-2">
                    <div>
                      {receipts.length === 0
                        ? "คุณยังไม่มีประวัติบิลสั่งซื้อในระบบ"
                        : "ไม่พบบิลใบเสร็จสำหรับตัวกรองนี้"}
                    </div>
                    {isAdmin && selectedCustomerCode !== "all" && (
                      <button
                        type="button"
                        onClick={() => setSelectedCustomerCode("all")}
                        className="text-amber-700 font-semibold hover:underline cursor-pointer"
                      >
                        ดูบิลของลูกค้าทั้งหมด
                      </button>
                    )}
                  </div>
                ) : (
                  filteredReceipts.map((item) => {
                    const isSelected = selectedReceipt?.receiptNo === item.receiptNo;
                    const itemSummary = calculateReceiptSummary(item);
                    const statusInfo = STATUS_META[item.status];
                    return (
                      <button
                        key={item.receiptNo}
                        type="button"
                        onClick={() => setSelectedReceiptNo(item.receiptNo)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                          isSelected
                            ? "bg-amber-50 border-amber-400"
                            : "bg-white border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {item.receiptNo}
                          </span>
                          <Badge variant={statusInfo.variant} size="sm">
                            {statusInfo.label}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-slate-800 line-clamp-1">
                            {item.customerName}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400 shrink-0">
                            {item.memberCode}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                          <span>{item.issuedAt}</span>
                          <span className="font-bold text-slate-900">
                            {formatCurrency(itemSummary.netTotal)}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Column: Printable Receipt Document */}
            <div className="lg:col-span-8 print:col-span-12">
              {!selectedReceipt ? (
                <div className="p-10 text-center rounded-xl bg-white border border-slate-200 text-xs text-slate-500 space-y-3">
                  <div>
                    {receipts.length === 0
                      ? "ยังไม่มีประวัติบิลสั่งซื้อภายใต้บัญชีของคุณ"
                      : "ยังไม่มีรายการบิลสำหรับตัวกรองที่เลือก"}
                  </div>
                  {receipts.length === 0 ? (
                    <Link
                      href="/chickens"
                      onClick={onClose}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors"
                    >
                      เลือกชมสินค้าในฟาร์ม
                    </Link>
                  ) : (
                    isAdmin &&
                    selectedCustomerCode !== "all" && (
                      <button
                        type="button"
                        onClick={() => setSelectedCustomerCode("all")}
                        className="text-amber-700 font-semibold hover:underline cursor-pointer"
                      >
                        แสดงบิลลูกค้าทั้งหมด
                      </button>
                    )
                  )}
                </div>
              ) : (
                <article
                  id="receipt-document"
                  className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5 text-slate-900 print:border-0 print:rounded-none print:p-0"
                >
                  {/* Issuer & Document Title Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                        <Icon name="rooster" size={18} />
                      </div>
                      <div className="space-y-0.5">
                        <h3 className="text-base font-bold tracking-tight text-slate-900">
                          CYBER GAMECOCK FARM
                        </h3>
                        <p className="text-[11px] text-slate-600">
                          ศูนย์อนุรักษ์และเพาะพันธุ์ไก่ชนมาตรฐานสากล (TOR Certified)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          99/1 ม.3 ต.บ้านป้อม อ.พระนครศรีอยุธยา จ.พระนครศรีอยุธยา 13000
                        </p>
                        <p className="text-[11px] text-slate-500">
                          เลขประจำตัวผู้เสียภาษี: 0145568001924 • โทร. 035-881-999
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right space-y-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        ใบเสร็จรับเงิน / ใบแจ้งยอดสั่งซื้อ
                      </div>
                      <div className="font-mono text-base font-bold text-slate-900">
                        {selectedReceipt.receiptNo}
                      </div>
                      <div>
                        <Badge
                          variant={STATUS_META[selectedReceipt.status].variant}
                          size="sm"
                        >
                          {STATUS_META[selectedReceipt.status].label}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Metadata & Customer Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        ข้อมูลผู้ซื้อ / ที่อยู่จัดส่ง
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        {selectedReceipt.customerName}
                      </div>
                      <div className="text-[11px] text-slate-600">
                        รหัสสมาชิก: <span className="font-mono font-semibold">{selectedReceipt.memberCode}</span> • โทร. {selectedReceipt.customerPhone}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-relaxed">
                        {selectedReceipt.customerAddress}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-[11px]">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        รายละเอียดการชำระเงิน
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">วันที่ออกเอกสาร:</span>
                        <span className="font-medium text-slate-900">{selectedReceipt.issuedAt}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">อ้างอิงคำสั่งซื้อ:</span>
                        <span className="font-mono font-medium text-slate-900">
                          {selectedReceipt.orderRef}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">วิธีชำระเงิน:</span>
                        <span className="font-medium text-slate-900 text-right">
                          {selectedReceipt.paymentMethod}
                        </span>
                      </div>
                      {selectedReceipt.trackingId && (
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">เลขติดตามพัสดุ:</span>
                          <span className="font-mono font-semibold text-amber-700">
                            {selectedReceipt.trackingId}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Line Items Table */}
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-[11px]">
                          <th className="py-2.5 px-3 font-semibold w-10 text-center">#</th>
                          <th className="py-2.5 px-3 font-semibold">รายการสินค้า / สายพันธุ์</th>
                          <th className="py-2.5 px-3 font-semibold text-center w-16">จำนวน</th>
                          <th className="py-2.5 px-3 font-semibold text-right w-24">ราคา/หน่วย</th>
                          <th className="py-2.5 px-3 font-semibold text-right w-28">รวมเงิน</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedReceipt.items.map((item, idx) => (
                          <tr key={item.id}>
                            <td className="py-2.5 px-3 text-center text-slate-500">
                              {idx + 1}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-semibold text-slate-900">{item.name}</div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                <span className="font-mono">{item.code}</span> • {item.categoryLabel}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-center font-medium text-slate-900">
                              {item.quantity}
                            </td>
                            <td className="py-2.5 px-3 text-right text-slate-700">
                              {formatCurrency(item.unitPrice)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-semibold text-slate-900">
                              {formatCurrency(item.quantity * item.unitPrice)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals & Note */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <div className="md:col-span-6 space-y-2.5">
                      {selectedReceipt.note && (
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] space-y-1">
                          <div className="font-semibold text-slate-800">หมายเหตุและเงื่อนไขการจัดส่ง</div>
                          <p className="text-slate-600 leading-relaxed">{selectedReceipt.note}</p>
                        </div>
                      )}

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Icon name="shield" size={13} className="text-emerald-600" />
                        <span>เอกสารอิเล็กทรอนิกส์ออกโดยระบบของ Cyber Gamecock Farm</span>
                      </div>
                    </div>

                    <div className="md:col-span-6 p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>รวมราคาสินค้า</span>
                        <span className="font-medium text-slate-900">
                          {formatCurrency(summary.subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>ส่วนลดสมาชิก VIP (5%)</span>
                        <span className="font-medium text-emerald-700">
                          -{formatCurrency(selectedReceipt.discountAmount)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>ค่าจัดส่งรถตู้แอร์ / กล่องสุญญากาศ</span>
                        <span className="font-medium text-slate-900">
                          {formatCurrency(selectedReceipt.shippingFee)}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                        <span className="text-sm font-bold text-slate-900">ยอดรวมสุทธิ</span>
                        <span className="text-lg font-bold text-slate-900">
                          {formatCurrency(summary.netTotal)}
                        </span>
                      </div>

                      <div className="pt-1.5 border-t border-slate-200 space-y-1 text-[11px]">
                        <div className="flex justify-between text-emerald-700 font-medium">
                          <span>ยอดที่ชำระแล้ว</span>
                          <span>{formatCurrency(summary.paidAmount)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-amber-800">
                          <span>ยอดคงเหลือค้างชำระ</span>
                          <span>{formatCurrency(summary.remainingAmount)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
