"use client";

import { useEffect, useMemo, useState } from "react";
import { TrackingOrder } from "@/type/farmType";
import { UserProfile } from "@/type/authType";
import { farmService } from "@/service/farmService";
import { toast } from "@/utils/toast";

export type TrackingStatusFilter = "all" | TrackingOrder["status"];

export interface CustomerTrackingGroup {
  memberCode: string;
  recipientName: string;
  recipientPhone: string;
  shipmentCount: number;
  inTransitCount: number;
  deliveredCount: number;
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

export function useTracking(isOpen: boolean = true, initialTrackingId?: string) {
  const [trackings, setTrackings] = useState<TrackingOrder[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [selectedCustomerCode, setSelectedCustomerCode] = useState<string>("all");
  const [selectedTrackingId, setSelectedTrackingId] = useState<string>(initialTrackingId || "");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<TrackingStatusFilter>("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  const isAuthenticated = Boolean(currentUser);
  const isAdmin = currentUser?.role === "admin";

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    const loadedUser = readStoredUser();

    farmService
      .getTrackingList(loadedUser)
      .then((data) => {
        if (cancelled) return;
        setCurrentUser(loadedUser);
        setTrackings(data);
        setSelectedCustomerCode("all");
        setStatusFilter("all");
        setSearchQuery("");

        if (initialTrackingId && data.some((item) => item.trackingId === initialTrackingId)) {
          setSelectedTrackingId(initialTrackingId);
        } else {
          setSelectedTrackingId((prev) =>
            data.some((item) => item.trackingId === prev)
              ? prev
              : data[0]?.trackingId || ""
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, initialTrackingId]);

  const customerGroups = useMemo<CustomerTrackingGroup[]>(() => {
    const map = new Map<string, CustomerTrackingGroup>();
    for (const item of trackings) {
      const existing = map.get(item.memberCode);
      const isTransit = item.status === "กำลังขนส่ง (รถแอร์)";
      const isDelivered = item.status === "จัดส่งแล้ว";
      if (existing) {
        existing.shipmentCount += 1;
        if (isTransit) existing.inTransitCount += 1;
        if (isDelivered) existing.deliveredCount += 1;
      } else {
        map.set(item.memberCode, {
          memberCode: item.memberCode,
          recipientName: item.recipientName,
          recipientPhone: item.recipientPhone,
          shipmentCount: 1,
          inTransitCount: isTransit ? 1 : 0,
          deliveredCount: isDelivered ? 1 : 0,
        });
      }
    }
    return Array.from(map.values());
  }, [trackings]);

  const activeCustomerGroup = useMemo<CustomerTrackingGroup | null>(() => {
    if (!isAdmin) {
      if (!currentUser) return null;
      if (customerGroups.length > 0) return customerGroups[0];
      return {
        memberCode: currentUser.memberCode || "-",
        recipientName: currentUser.name,
        recipientPhone: currentUser.phone || "-",
        shipmentCount: 0,
        inTransitCount: 0,
        deliveredCount: 0,
      };
    }

    if (selectedCustomerCode === "all") return null;
    return customerGroups.find((g) => g.memberCode === selectedCustomerCode) || null;
  }, [isAdmin, currentUser, customerGroups, selectedCustomerCode]);

  const filteredTrackings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return trackings.filter((item) => {
      const matchesCustomer =
        !isAdmin || selectedCustomerCode === "all"
          ? true
          : item.memberCode === selectedCustomerCode;
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const matchesQuery =
        !query ||
        item.trackingId.toLowerCase().includes(query) ||
        (item.orderRef && item.orderRef.toLowerCase().includes(query)) ||
        (item.receiptNo && item.receiptNo.toLowerCase().includes(query)) ||
        item.recipientName.toLowerCase().includes(query) ||
        item.memberCode.toLowerCase().includes(query) ||
        item.itemDescription.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query);
      return matchesCustomer && matchesStatus && matchesQuery;
    });
  }, [trackings, isAdmin, selectedCustomerCode, statusFilter, searchQuery]);

  const selectedTracking = useMemo(() => {
    return (
      filteredTrackings.find((item) => item.trackingId === selectedTrackingId) ||
      filteredTrackings[0] ||
      null
    );
  }, [filteredTrackings, selectedTrackingId]);

  const handleCopyTrackingId = (trackingId: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(trackingId).catch(() => {});
    }
    setCopiedNotice(trackingId);
    toast.success(`คัดลอกหมายเลขพัสดุ ${trackingId} แล้ว`);
    setTimeout(() => setCopiedNotice(null), 2200);
  };

  return {
    trackings,
    currentUser,
    isAuthenticated,
    isAdmin,
    customerGroups,
    activeCustomerGroup,
    selectedCustomerCode,
    setSelectedCustomerCode,
    filteredTrackings,
    selectedTracking,
    selectedTrackingId,
    setSelectedTrackingId,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    copiedNotice,
    handleCopyTrackingId,
  };
}
