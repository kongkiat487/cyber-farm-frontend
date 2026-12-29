"use client";

import { useEffect, useMemo, useState } from "react";
import { ReceiptOrder } from "@/type/farmType";
import { UserProfile } from "@/type/authType";
import { farmService } from "@/service/farmService";
import { toast } from "@/utils/toast";
import { pushCustomNotification } from "@/hook/useNotifications";

export type ReceiptStatusFilter = "all" | ReceiptOrder["status"];

export interface CustomerReceiptGroup {
  memberCode: string;
  customerName: string;
  customerPhone: string;
  billCount: number;
  totalNet: number;
  totalPaid: number;
  totalRemaining: number;
}

export function calculateReceiptSummary(receipt: ReceiptOrder | null) {
  if (!receipt) {
    return {
      subtotal: 0,
      netTotal: 0,
      paidAmount: 0,
      remainingAmount: 0,
    };
  }

  const subtotal = receipt.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const netTotal = Math.max(0, subtotal - receipt.discountAmount + receipt.shippingFee);

  const paidAmount =
    receipt.status === "paid"
      ? netTotal
      : receipt.status === "deposit"
      ? receipt.depositPaid ?? Math.round(netTotal * 0.3)
      : 0;

  const remainingAmount = Math.max(0, netTotal - paidAmount);

  return {
    subtotal,
    netTotal,
    paidAmount,
    remainingAmount,
  };
}

function readStoredUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.localStorage.getItem("cyber_farm_user");
    return saved ? (JSON.parse(saved) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function useReceipt(isOpen: boolean = true) {
  const [receipts, setReceipts] = useState<ReceiptOrder[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [selectedCustomerCode, setSelectedCustomerCode] = useState<string>("all");
  const [selectedReceiptNo, setSelectedReceiptNo] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<ReceiptStatusFilter>("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  const isAuthenticated = Boolean(currentUser);
  const isAdmin = currentUser?.role === "admin";

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    const loadedUser = readStoredUser();

    farmService
      .getReceiptList(loadedUser)
      .then((data) => {
        if (cancelled) return;
        setCurrentUser(loadedUser);
        setReceipts(data);
        setSelectedCustomerCode("all");
        setSelectedReceiptNo((prev) =>
          data.some((item) => item.receiptNo === prev)
            ? prev
            : data[0]?.receiptNo || ""
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const customerGroups = useMemo<CustomerReceiptGroup[]>(() => {
    const map = new Map<string, CustomerReceiptGroup>();
    for (const r of receipts) {
      const s = calculateReceiptSummary(r);
      const existing = map.get(r.memberCode);
      if (existing) {
        existing.billCount += 1;
        existing.totalNet += s.netTotal;
        existing.totalPaid += s.paidAmount;
        existing.totalRemaining += s.remainingAmount;
      } else {
        map.set(r.memberCode, {
          memberCode: r.memberCode,
          customerName: r.customerName,
          customerPhone: r.customerPhone,
          billCount: 1,
          totalNet: s.netTotal,
          totalPaid: s.paidAmount,
          totalRemaining: s.remainingAmount,
        });
      }
    }
    return Array.from(map.values());
  }, [receipts]);

  const activeCustomerGroup = useMemo<CustomerReceiptGroup | null>(() => {
    if (!isAdmin) {
      if (!currentUser) return null;
      if (customerGroups.length > 0) return customerGroups[0];
      return {
        memberCode: currentUser.memberCode || "-",
        customerName: currentUser.name,
        customerPhone: currentUser.phone || "-",
        billCount: 0,
        totalNet: 0,
        totalPaid: 0,
        totalRemaining: 0,
      };
    }

    if (selectedCustomerCode === "all") return null;
    return customerGroups.find((g) => g.memberCode === selectedCustomerCode) || null;
  }, [isAdmin, currentUser, customerGroups, selectedCustomerCode]);

  const filteredReceipts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return receipts.filter((r) => {
      const matchesCustomer =
        !isAdmin || selectedCustomerCode === "all"
          ? true
          : r.memberCode === selectedCustomerCode;
      const matchesStatus = statusFilter === "all" || r.status === statusFilter;
      const matchesQuery =
        !query ||
        r.receiptNo.toLowerCase().includes(query) ||
        r.orderRef.toLowerCase().includes(query) ||
        r.customerName.toLowerCase().includes(query) ||
        r.memberCode.toLowerCase().includes(query) ||
        r.items.some((item) => item.name.toLowerCase().includes(query));
      return matchesCustomer && matchesStatus && matchesQuery;
    });
  }, [receipts, isAdmin, selectedCustomerCode, searchQuery, statusFilter]);

  const selectedReceipt = useMemo(() => {
    return (
      filteredReceipts.find((r) => r.receiptNo === selectedReceiptNo) ||
      filteredReceipts[0] ||
      null
    );
  }, [filteredReceipts, selectedReceiptNo]);

  const summary = useMemo(
    () => calculateReceiptSummary(selectedReceipt),
    [selectedReceipt]
  );

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleCopyReceiptNo = (receiptNo: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(receiptNo).catch(() => {});
    }
    setCopiedNotice(`คัดลอกเลขที่บิล ${receiptNo} แล้ว`);
    toast.success(`คัดลอกเลขที่บิล ${receiptNo} แล้ว`);
    setTimeout(() => setCopiedNotice(null), 2200);
  };

  const handleMarkPaidDemo = (receiptNo: string) => {
    const target = receipts.find((item) => item.receiptNo === receiptNo);
    setReceipts((prev) =>
      prev.map((item) =>
        item.receiptNo === receiptNo ? { ...item, status: "paid" } : item
      )
    );
    pushCustomNotification({
      title: `ยืนยันชำระเงินครบแล้ว (${receiptNo})`,
      message: target?.trackingId
        ? `บิล ${receiptNo} ชำระครบถ้วน พร้อมจัดส่งพัสดุ ${target.trackingId}`
        : `บิล ${receiptNo} ได้รับการยืนยันยอดชำระครบถ้วนแล้ว`,
      category: "receipt",
      createdAt: "เมื่อสักครู่",
      memberCode: target?.memberCode || currentUser?.memberCode,
      actionType: "receipt",
      actionTarget: receiptNo,
      actionLabel: "ดูใบเสร็จรับเงิน",
    });
    toast.success(`ยืนยันการชำระเงินบิล ${receiptNo} ครบแล้ว`, "ชำระเงินสำเร็จ");
  };

  return {
    receipts,
    currentUser,
    isAuthenticated,
    isAdmin,
    customerGroups,
    activeCustomerGroup,
    selectedCustomerCode,
    setSelectedCustomerCode,
    filteredReceipts,
    selectedReceipt,
    selectedReceiptNo,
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
  };
}
