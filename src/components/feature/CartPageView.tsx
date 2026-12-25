"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ReceiptOrder } from "@/type/farmType";
import { useCart } from "@/hook/useCart";
import { formatCurrency } from "@/utils/formatNumber";
import { PageShell } from "./PageShell";
import { ReceiptModal } from "./ReceiptModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Icon } from "@/components/ui/Icon";

interface TickBoxProps {
  checked: boolean;
  onToggle: () => void;
  ariaLabel: string;
}

const TickBox: React.FC<TickBoxProps> = ({ checked, onToggle, ariaLabel }) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onToggle}
    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
      checked
        ? "bg-amber-600 border-amber-600 text-white"
        : "bg-white border-slate-300 hover:border-amber-600 text-transparent"
    }`}
  >
    <Icon name="check" size={13} strokeWidth={2.5} />
  </button>
);

export const CartPageView: React.FC = () => {
  const {
    items,
    selectedIds,
    selectedItems,
    isAllSelected,
    cartCount,
    selectedQuantityCount,
    allItemsSubtotal,
    subtotal,
    currentUser,
    hasLiveChicken,
    hasPhysicalGoods,
    canUseDeposit,
    toastMessage,
    updateQuantity,
    removeItem,
    removeSelectedItems,
    clearCart,
    toggleSelectItem,
    toggleSelectAll,
    selectAllItems,
    getShippingFee,
    submitOrder,
  } = useCart();

  const [shippingMethod, setShippingMethod] = useState<"delivery" | "pickup">("delivery");
  const [paymentMode, setPaymentMode] = useState<"full" | "deposit">("full");
  const [paymentChannel, setPaymentChannel] = useState<"promptpay" | "bank">("promptpay");

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [orderNote, setOrderNote] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedReceipt, setSubmittedReceipt] = useState<ReceiptOrder | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);

  const resolvedName = customerName || currentUser?.name || "";
  const resolvedPhone = customerPhone || currentUser?.phone || "";
  const shippingFee = getShippingFee(shippingMethod);
  const discountAmount = currentUser ? Math.round(subtotal * 0.05) : 0;
  const netTotal = Math.max(0, subtotal - discountAmount + shippingFee);
  const activePaymentMode = canUseDeposit ? paymentMode : "full";
  const payableNow =
    activePaymentMode === "deposit" ? Math.round(netTotal * 0.3) : netTotal;
  const remainingLater = Math.max(0, netTotal - payableNow);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedItems.length === 0) {
      setFormError("กรุณาติ๊กเลือกสินค้าอย่างน้อย 1 รายการที่ต้องการสั่งซื้อ");
      return;
    }

    if (!resolvedName.trim() || !resolvedPhone.trim()) {
      setFormError("กรุณากรอกชื่อผู้รับและเบอร์โทรศัพท์สำหรับติดต่อ");
      return;
    }

    if (hasPhysicalGoods && shippingMethod === "delivery" && !customerAddress.trim()) {
      setFormError("กรุณากรอกที่อยู่สำหรับจัดส่งสินค้า");
      return;
    }

    setFormError(null);
    const createdReceipt = submitOrder({
      customerName: resolvedName.trim(),
      customerPhone: resolvedPhone.trim(),
      customerAddress: customerAddress.trim(),
      shippingMethod,
      paymentMode: activePaymentMode,
      paymentChannel,
      note: orderNote.trim() || undefined,
    });
    setSubmittedReceipt(createdReceipt);
  };

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm">
                ตะกร้าสินค้า Cyber Farm
              </Badge>
              {currentUser && (
                <Badge variant="success" size="sm">
                  สมาชิก {currentUser.memberCode || "VIP"} (ลดอัตโนมัติ 5%)
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              ตะกร้าสินค้าและเลือกชำระเงิน
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              เก็บสินค้าไว้ในตะกร้าได้หลายรายการ ติ๊กเลือกสั่งซื้อเฉพาะรายการที่ต้องการ หรือกดเลือกทั้งหมดเพื่อซื้อทีเดียว
            </p>
          </div>

          <Link
            href="/chickens"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors self-start sm:self-center shrink-0"
          >
            <Icon name="arrowLeft" size={14} />
            <span>เลือกชมสินค้าเพิ่ม</span>
          </Link>
        </div>
      </section>

      {/* Order Confirmation State */}
      {submittedReceipt ? (
        <section className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 max-w-2xl mx-auto text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
            <Icon name="check" size={26} />
          </div>

          <div className="space-y-1.5">
            <Badge variant="success" size="sm">
              บันทึกคำสั่งซื้อสำเร็จ
            </Badge>
            <h2 className="text-xl font-bold text-slate-900">
              ขอบคุณสำหรับคำสั่งซื้อของคุณ
            </h2>
            <p className="text-xs text-slate-600">
              ระบบได้ออกใบเสร็จเลขที่{" "}
              <span className="font-mono font-bold text-slate-900">
                {submittedReceipt.receiptNo}
              </span>{" "}
              เรียบร้อยแล้ว
              {items.length > 0 && (
                <span className="block mt-1 text-amber-700">
                  (ยังมีสินค้าที่ไม่ได้เลือกอีก {items.length} รายการเก็บไว้ในตะกร้า)
                </span>
              )}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">เลขที่ใบเสร็จ:</span>
              <span className="font-mono font-bold text-slate-900">
                {submittedReceipt.receiptNo}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">อ้างอิงคำสั่งซื้อ:</span>
              <span className="font-mono text-slate-900">{submittedReceipt.orderRef}</span>
            </div>
            {submittedReceipt.trackingId && (
              <div className="flex justify-between">
                <span className="text-slate-500">รหัสติดตามขนส่ง:</span>
                <span className="font-mono font-semibold text-amber-700">
                  {submittedReceipt.trackingId}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-500">จำนวนรายการที่สั่ง:</span>
              <span className="font-medium text-slate-900">
                {submittedReceipt.items.length} รายการ
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowReceiptModal(true)}
            >
              <Icon name="receipt" size={15} />
              <span>เปิดดูใบเสร็จรับเงิน</span>
            </Button>

            {items.length > 0 ? (
              <Button
                variant="outline"
                size="md"
                onClick={() => setSubmittedReceipt(null)}
              >
                กลับไปดูสินค้าที่เหลือในตะกร้า ({items.length})
              </Button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
              >
                กลับหน้าแรก
              </Link>
            )}
          </div>
        </section>
      ) : items.length === 0 ? (
        /* Empty Cart State */
        <section className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Icon name="cart" size={22} />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900">
              ยังไม่มีสินค้าในตะกร้าของคุณ
            </h2>
            <p className="text-xs text-slate-500">
              เลือกชมไก่ชนสายเลือดแชมป์ ไข่เชื้อ หรือเวชภัณฑ์มาตรฐานฟาร์มเพื่อเพิ่มลงตะกร้า
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Link
              href="/chickens"
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
            >
              ดูไก่ชนมีชีวิต
            </Link>
            <Link
              href="/eggs"
              className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors"
            >
              ดูไข่เชื้อพร้อมเพาะ
            </Link>
            <Link
              href="/equipments"
              className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors"
            >
              ดูอุปกรณ์ & เวชภัณฑ์
            </Link>
          </div>
        </section>
      ) : (
        /* Shopee-Style Cart & Checkout Workspace */
        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Select-All Bar, Grouped Cart Items, Shipping & Address */}
          <div className="lg:col-span-8 space-y-5">
            {/* Master Select-All Bar (Shopee Header Bar) */}
            <div className="rounded-xl bg-white border border-slate-200 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <TickBox
                  checked={isAllSelected}
                  onToggle={toggleSelectAll}
                  ariaLabel="เลือกสินค้าทั้งหมดในตะกร้า"
                />
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="text-sm font-semibold text-slate-900 cursor-pointer text-left"
                >
                  เลือกทั้งหมด ({items.length} รายการ • {cartCount} ชิ้น)
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="text-slate-500">
                  มูลค่าทั้งตะกร้า:{" "}
                  <b className="text-slate-900">{formatCurrency(allItemsSubtotal)}</b>
                </span>
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={removeSelectedItems}
                    className="text-rose-600 hover:text-rose-700 font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Icon name="trash" size={13} />
                    <span>ลบที่เลือก ({selectedItems.length})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-slate-500 hover:text-rose-600 font-medium cursor-pointer"
                >
                  ล้างทั้งหมด
                </button>
              </div>
            </div>

            {/* Cart Items List (1 TickBox per item card) */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden divide-y divide-slate-100">
              {items.map((item) => {
                const isChecked = selectedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      isChecked ? "bg-white" : "bg-slate-50/70 opacity-75"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="pt-1.5">
                        <TickBox
                          checked={isChecked}
                          onToggle={() => toggleSelectItem(item.id)}
                          ariaLabel={`เลือก ${item.name}`}
                        />
                      </div>

                      <div
                        onClick={() => toggleSelectItem(item.id)}
                        className="w-20 h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center cursor-pointer"
                      >
                        {item.imageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Icon name="package" size={22} className="text-slate-400" />
                        )}
                      </div>

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="dark" size="sm">
                            {item.code}
                          </Badge>
                          <Badge variant="neutral" size="sm">
                            {item.categoryLabel}
                          </Badge>
                          {item.isDepositEligible && (
                            <Badge variant="warning" size="sm">
                              มัดจำ 30% ได้
                            </Badge>
                          )}
                        </div>
                        <h3
                          onClick={() => toggleSelectItem(item.id)}
                          className="text-sm font-bold text-slate-900 leading-snug cursor-pointer hover:text-amber-700 transition-colors"
                        >
                          {item.name}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {item.subtitle}
                          </p>
                        )}
                        <div className="text-xs text-slate-600 pt-0.5">
                          ราคา/หน่วย:{" "}
                          <span className="font-semibold text-slate-900">
                            {formatCurrency(item.unitPrice)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pl-8 sm:pl-0">
                      <div className="text-base font-bold text-slate-900">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l-lg cursor-pointer"
                            aria-label="ลดจำนวน"
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <span className="px-3 text-xs font-bold text-slate-900 min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r-lg cursor-pointer"
                            aria-label="เพิ่มจำนวน"
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer"
                          aria-label="ลบรายการ"
                        >
                          <Icon name="trash" size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Shipping Method (shown when selected items contain physical goods) */}
            {selectedItems.length > 0 && hasPhysicalGoods && (
              <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Icon name="truck" size={17} className="text-slate-600" />
                  <h2 className="text-sm font-bold text-slate-900">
                    รูปแบบการจัดส่งสำหรับสินค้าที่เลือก
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("delivery")}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                      shippingMethod === "delivery"
                        ? "border-amber-600 bg-amber-50/60"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">
                        {hasLiveChicken
                          ? "รถตู้ควบคุมอุณหภูมิ (Live Van)"
                          : "จัดส่งด่วน / กล่องโฟมสุญญากาศ"}
                      </span>
                      <span className="font-bold text-amber-700">
                        {formatCurrency(getShippingFee("delivery"))}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {hasLiveChicken
                        ? "ดูแลน้ำและอาหารตลอดทาง แจ้งทะเบียนรถและเบอร์คนขับทันที"
                        : "แพ็กกันกระแทกอย่างดี จัดส่งด่วนทั่วประเทศภายใน 1-2 วัน"}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod("pickup")}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                      shippingMethod === "pickup"
                        ? "border-amber-600 bg-amber-50/60"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">
                        รับสินค้าเองที่ฟาร์ม (จ.อยุธยา)
                      </span>
                      <span className="font-bold text-emerald-700">ฟรี</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      นัดหมายวันเวลารับและตรวจดูไก่ชนตัวจริงได้ที่สนามซ้อม Cyber Farm
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* Customer Shipping / Contact Form */}
            {selectedItems.length > 0 && (
              <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon name="mapPin" size={17} className="text-slate-600" />
                    <h2 className="text-sm font-bold text-slate-900">
                      ข้อมูลผู้สั่งซื้อและที่อยู่จัดส่ง
                    </h2>
                  </div>
                  {!currentUser && (
                    <Link
                      href="/login"
                      className="text-xs text-amber-700 font-semibold hover:underline"
                    >
                      เข้าสู่ระบบเพื่อรับส่วนลดสมาชิก 5%
                    </Link>
                  )}
                </div>

                {formError && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                    <Icon name="info" size={14} />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <Input
                    label="ชื่อ-นามสกุลผู้รับ *"
                    placeholder="เช่น คุณสมชาย ใจดี"
                    value={resolvedName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                  <Input
                    label="เบอร์โทรศัพท์ติดต่อ *"
                    placeholder="เช่น 089-xxx-xxxx"
                    value={resolvedPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                  />
                </div>

                {hasPhysicalGoods && shippingMethod === "delivery" && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 block">
                      ที่อยู่จัดส่ง / จุดนัดรับรถตู้ *
                    </label>
                    <textarea
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด รหัสไปรษณีย์"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-600"
                      required
                    />
                  </div>
                )}

                <Input
                  label="หมายเหตุถึงฟาร์ม (ไม่บังคับ)"
                  placeholder="เช่น ช่วงเวลาที่สะดวกรับสาย หรือขอคลิปอัปเดตก่อนขึ้นรถ"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                />
              </div>
            )}

            {/* Shopee-Style Sticky Bottom Bar */}
            <div className="sticky bottom-3 z-20 rounded-xl bg-white border border-slate-300 px-4 sm:px-5 py-3.5 shadow-md flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <TickBox
                  checked={isAllSelected}
                  onToggle={toggleSelectAll}
                  ariaLabel="เลือกสินค้าทั้งหมด"
                />
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="text-xs sm:text-sm font-semibold text-slate-900 cursor-pointer"
                >
                  เลือกทั้งหมด ({items.length})
                </button>
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={removeSelectedItems}
                    className="hidden sm:inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-medium cursor-pointer"
                  >
                    <Icon name="trash" size={13} />
                    <span>ลบที่เลือก</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <div className="text-right">
                  <div className="text-[11px] text-slate-500">
                    รวมที่เลือก ({selectedItems.length} รายการ • {selectedQuantityCount} ชิ้น)
                  </div>
                  <div className="text-base sm:text-lg font-bold text-amber-700">
                    {formatCurrency(netTotal)}
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="amber"
                  size="md"
                  disabled={selectedItems.length === 0}
                  className="font-bold px-5"
                >
                  {selectedItems.length === 0
                    ? "เลือกสินค้าก่อน"
                    : isAllSelected
                    ? "ซื้อทั้งหมด"
                    : `สั่งซื้อ (${selectedItems.length})`}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Order Summary (Selected Items + All-Items Option) */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-22">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  สรุปยอดสั่งซื้อ
                </h2>
                <Badge
                  variant={selectedItems.length > 0 ? "warning" : "neutral"}
                  size="sm"
                >
                  เลือก {selectedItems.length}/{items.length} รายการ
                </Badge>
              </div>

              {/* Quick Switch to Buy Everything in Cart */}
              {!isAllSelected && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold text-amber-900">
                      ต้องการสั่งซื้อทั้งหมดทีเดียว?
                    </div>
                    <div className="text-[11px] text-amber-800">
                      รวม {items.length} รายการ ({formatCurrency(allItemsSubtotal)})
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="amber"
                    size="sm"
                    onClick={selectAllItems}
                  >
                    เลือกทั้งหมด
                  </Button>
                </div>
              )}

              {/* Payment Mode Toggle (Full vs 30% Deposit) */}
              {canUseDeposit && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700">
                    เงื่อนไขการชำระเงิน
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setPaymentMode("full")}
                      className={`py-2 px-3 rounded-lg border font-medium cursor-pointer transition-colors ${
                        activePaymentMode === "full"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      ชำระเต็ม 100%
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMode("deposit")}
                      className={`py-2 px-3 rounded-lg border font-medium cursor-pointer transition-colors ${
                        activePaymentMode === "deposit"
                          ? "bg-amber-600 text-white border-amber-600"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      มัดจำก่อน 30%
                    </button>
                  </div>
                </div>
              )}

              {/* Payment Channel */}
              {selectedItems.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Icon name="creditCard" size={14} className="text-slate-500" />
                    <span>ช่องทางชำระเงิน</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <label
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                        paymentChannel === "promptpay"
                          ? "border-amber-600 bg-amber-50/50"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium text-slate-800">
                        <input
                          type="radio"
                          name="paymentChannel"
                          checked={paymentChannel === "promptpay"}
                          onChange={() => setPaymentChannel("promptpay")}
                          className="text-amber-600 focus:ring-amber-500"
                        />
                        <span>PromptPay QR</span>
                      </span>
                      <Badge variant="success" size="sm">
                        ตรวจสอบไว
                      </Badge>
                    </label>

                    <label
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                        paymentChannel === "bank"
                          ? "border-amber-600 bg-amber-50/50"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium text-slate-800">
                        <input
                          type="radio"
                          name="paymentChannel"
                          checked={paymentChannel === "bank"}
                          onChange={() => setPaymentChannel("bank")}
                          className="text-amber-600 focus:ring-amber-500"
                        />
                        <span>โอนบัญชีธนาคาร (SCB / KBANK)</span>
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>ราคาสินค้าที่เลือก ({selectedQuantityCount} ชิ้น)</span>
                  <span className="font-medium text-slate-900">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>ส่วนลดสมาชิก VIP (5%)</span>
                  <span className="font-medium text-emerald-700">
                    {discountAmount > 0 ? `-${formatCurrency(discountAmount)}` : "฿0"}
                  </span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>ค่าจัดส่ง</span>
                  <span className="font-medium text-slate-900">
                    {shippingFee > 0 ? formatCurrency(shippingFee) : "ฟรี"}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900">
                    {isAllSelected ? "ยอดรวมทั้งหมด" : "ยอดรวมที่เลือก"}
                  </span>
                  <span className="text-xl font-bold text-slate-900">
                    {formatCurrency(netTotal)}
                  </span>
                </div>

                {activePaymentMode === "deposit" && selectedItems.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                    <div className="flex justify-between font-bold text-amber-900">
                      <span>ยอดมัดจำที่ชำระตอนนี้ (30%)</span>
                      <span>{formatCurrency(payableNow)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-amber-800">
                      <span>ยอดคงเหลือชำระปลายทาง</span>
                      <span>{formatCurrency(remainingLater)}</span>
                    </div>
                  </div>
                )}
              </div>

              {selectedItems.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                  กรุณาติ๊กเลือกสินค้าอย่างน้อย 1 รายการทางซ้ายมือ
                </div>
              ) : (
                <Button
                  type="submit"
                  variant="amber"
                  size="lg"
                  className="w-full font-bold py-2.5"
                >
                  <Icon name="check" size={16} />
                  <span>
                    {isAllSelected
                      ? `สั่งซื้อทั้งหมด (${formatCurrency(payableNow)})`
                      : `สั่งซื้อที่เลือก ${selectedItems.length} รายการ (${formatCurrency(payableNow)})`}
                  </span>
                </Button>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <Icon name="shield" size={13} className="text-emerald-600" />
                <span>สินค้าที่ไม่ได้เลือกจะยังคงอยู่ในตะกร้าของคุณ</span>
              </div>
            </div>
          </aside>
        </form>
      )}

      <ReceiptModal
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
      />
    </PageShell>
  );
};
