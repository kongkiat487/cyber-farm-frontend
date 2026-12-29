"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { CartItem, CartItemType, ReceiptOrder } from "@/type/farmType";
import { UserProfile } from "@/type/authType";
import { toast } from "@/utils/toast";
import { triggerFlyToCart } from "@/utils/flyToCart";
import { pushCustomNotification } from "@/hook/useNotifications";

const CART_ITEMS_STORAGE_KEY = "cyber_farm_cart_items";
const CART_SELECTED_STORAGE_KEY = "cyber_farm_cart_selected";
const CUSTOM_RECEIPTS_STORAGE_KEY = "cyber_farm_custom_receipts";
const CART_EVENT_NAME = "cyber-farm-cart-updated";

const DEFAULT_CART_ITEMS: CartItem[] = [
  {
    id: "chk-101",
    code: "CF-101",
    name: "เจ้าเสือดำ แข้งหน้าถี่ ปากไว",
    categoryLabel: "ไก่ชนมีชีวิต",
    itemType: "chicken",
    unitPrice: 35000,
    quantity: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80",
    subtitle: "สายเลือด: ยอดมงคล + ม้าสีหมอก • นน. 2.85 กก.",
    isDepositEligible: true,
  },
  {
    id: "egg-01-pkg-3",
    code: "PAIR-YOK-99",
    name: "คู่ผสมเงินล้าน: พ่อหยกคีรี X แม่กุหลาบทอง (ชุด 3 ฟอง)",
    categoryLabel: "ไข่เชื้อพร้อมเพาะ",
    itemType: "egg",
    unitPrice: 9975,
    quantity: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80",
    subtitle: "Tier VIP • ชุดฟักมาตรฐาน 3 ฟอง (ลด 5%)",
  },
  {
    id: "med-01",
    code: "MED-01",
    name: "สมุนไพรบำรุงกำลัง ไซเบอร์ เพาเวอร์ (Cyber Power)",
    categoryLabel: "บำรุงกำลัง",
    itemType: "medical",
    unitPrice: 450,
    quantity: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80",
    subtitle: "กระปุก 100 เม็ด • บำรุงเลือดและกำลังบิน",
  },
];

export interface CheckoutInput {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  shippingMethod: "delivery" | "pickup";
  paymentMode: "full" | "deposit";
  paymentChannel: "promptpay" | "bank";
  note?: string;
}

function readCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return DEFAULT_CART_ITEMS;
  try {
    const saved = window.localStorage.getItem(CART_ITEMS_STORAGE_KEY);
    if (saved === null) return DEFAULT_CART_ITEMS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : DEFAULT_CART_ITEMS;
  } catch {
    return DEFAULT_CART_ITEMS;
  }
}

function writeCartToStorage(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_ITEMS_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_EVENT_NAME));
  } catch {
    // Ignore storage errors
  }
}

function readSelectedFromStorage(items: CartItem[]): string[] {
  const validIds = items.map((i) => i.id);
  if (typeof window === "undefined") return validIds;
  try {
    const saved = window.localStorage.getItem(CART_SELECTED_STORAGE_KEY);
    if (saved === null) return validIds;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed)
      ? (parsed as string[]).filter((id) => validIds.includes(id))
      : validIds;
  } catch {
    return validIds;
  }
}

function writeSelectedToStorage(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_SELECTED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

export function useCart() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>(DEFAULT_CART_ITEMS);
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    DEFAULT_CART_ITEMS.map((item) => item.id)
  );
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const syncFromStorage = () => {
      const storedItems = readCartFromStorage();
      setItems(storedItems);
      setSelectedIds(readSelectedFromStorage(storedItems));
      try {
        const savedUser = window.localStorage.getItem("cyber_farm_user");
        setCurrentUser(savedUser ? (JSON.parse(savedUser) as UserProfile) : null);
      } catch {
        setCurrentUser(null);
      }
    };

    const timer = window.setTimeout(syncFromStorage, 0);
    window.addEventListener(CART_EVENT_NAME, syncFromStorage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CART_EVENT_NAME, syncFromStorage);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    toast.success(message, "เพิ่มลงตะกร้าสำเร็จ");
  }, []);

  const addItem = useCallback(
    (
      newItem: Omit<CartItem, "quantity">,
      quantity: number = 1,
      sourceEl?: HTMLElement | null
    ) => {
      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === newItem.id);
        const next =
          existingIndex >= 0
            ? prev.map((item, idx) =>
                idx === existingIndex
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            : [...prev, { ...newItem, quantity }];
        writeCartToStorage(next);
        return next;
      });

      setSelectedIds((prev) => {
        const next = prev.includes(newItem.id) ? prev : [...prev, newItem.id];
        writeSelectedToStorage(next);
        return next;
      });

      if (sourceEl) {
        triggerFlyToCart({
          sourceEl,
          title: newItem.name,
          code: newItem.code,
          imageUrl: newItem.imageUrl,
          onLand: () => showToast(`เพิ่ม "${newItem.name}" ลงตะกร้าแล้ว`),
        });
      } else {
        showToast(`เพิ่ม "${newItem.name}" ลงตะกร้าแล้ว`);
      }
    },
    [showToast]
  );

  const buyNow = useCallback(
    (newItem: Omit<CartItem, "quantity">, quantity: number = 1) => {
      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === newItem.id);
        const next =
          existingIndex >= 0
            ? prev.map((item, idx) =>
                idx === existingIndex
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            : [...prev, { ...newItem, quantity }];
        writeSelectedToStorage([newItem.id]);
        writeCartToStorage(next);
        return next;
      });
      setSelectedIds([newItem.id]);
      toast.info(`เลือก "${newItem.name}" สำหรับสั่งซื้อทันที`, "กำลังไปหน้าตะกร้า");
      router.push("/cart");
    },
    [router]
  );

  const addToCart = useCallback(
    (quantity: number = 1, label?: string) => {
      addItem(
        {
          id: `quick-${label || "item"}`,
          code: "CF-ITEM",
          name: label || "สินค้าจากฟาร์ม Cyber Gamecock",
          categoryLabel: "สินค้าฟาร์ม",
          itemType: "medical",
          unitPrice: 450,
        },
        quantity
      );
    },
    [addItem]
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) => {
      const next =
        quantity <= 0
          ? prev.filter((item) => item.id !== id)
          : prev.map((item) =>
              item.id === id ? { ...item, quantity } : item
            );
      writeCartToStorage(next);
      return next;
    });
    if (quantity <= 0) {
      setSelectedIds((prev) => {
        const next = prev.filter((sid) => sid !== id);
        writeSelectedToStorage(next);
        return next;
      });
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      writeCartToStorage(next);
      return next;
    });
    setSelectedIds((prev) => {
      const next = prev.filter((sid) => sid !== id);
      writeSelectedToStorage(next);
      return next;
    });
    toast.info("นำสินค้าออกจากตะกร้าแล้ว");
  }, []);

  const removeSelectedItems = useCallback(
    (silent: boolean = false) => {
      setItems((prev) => {
        const next = prev.filter((item) => !selectedIds.includes(item.id));
        writeCartToStorage(next);
        return next;
      });
      setSelectedIds([]);
      writeSelectedToStorage([]);
      if (!silent) {
        toast.info("ลบสินค้าที่เลือกออกจากตะกร้าแล้ว");
      }
    },
    [selectedIds]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setSelectedIds([]);
    writeCartToStorage([]);
    writeSelectedToStorage([]);
    toast.info("ล้างรายการในตะกร้าทั้งหมดแล้ว");
  }, []);

  const toggleSelectItem = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((sid) => sid !== id)
        : [...prev, id];
      writeSelectedToStorage(next);
      return next;
    });
  }, []);

  const isAllSelected = useMemo(
    () => items.length > 0 && items.every((item) => selectedIds.includes(item.id)),
    [items, selectedIds]
  );

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      const next =
        items.length > 0 && items.every((item) => prev.includes(item.id))
          ? []
          : items.map((item) => item.id);
      writeSelectedToStorage(next);
      return next;
    });
  }, [items]);

  const selectAllItems = useCallback(() => {
    const next = items.map((item) => item.id);
    setSelectedIds(next);
    writeSelectedToStorage(next);
  }, [items]);

  const toggleSelectGroup = useCallback(
    (groupType: CartItemType) => {
      const groupIds = items
        .filter((item) => item.itemType === groupType)
        .map((item) => item.id);
      if (groupIds.length === 0) return;

      setSelectedIds((prev) => {
        const allGroupSelected = groupIds.every((id) => prev.includes(id));
        const next = allGroupSelected
          ? prev.filter((id) => !groupIds.includes(id))
          : Array.from(new Set([...prev, ...groupIds]));
        writeSelectedToStorage(next);
        return next;
      });
    },
    [items]
  );

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.includes(item.id)),
    [items, selectedIds]
  );

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const selectedQuantityCount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedItems]
  );

  const allItemsSubtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [selectedItems]
  );

  const hasLiveChicken = useMemo(
    () => selectedItems.some((item) => item.itemType === "chicken"),
    [selectedItems]
  );

  const hasEggs = useMemo(
    () => selectedItems.some((item) => item.itemType === "egg"),
    [selectedItems]
  );

  const hasPhysicalGoods = useMemo(
    () => selectedItems.some((item) => item.itemType !== "livePass"),
    [selectedItems]
  );

  const canUseDeposit = useMemo(
    () =>
      selectedItems.some(
        (item) => item.isDepositEligible || item.itemType === "chicken"
      ),
    [selectedItems]
  );

  const getShippingFee = useCallback(
    (method: "delivery" | "pickup") => {
      if (selectedItems.length === 0 || method === "pickup" || !hasPhysicalGoods) {
        return 0;
      }
      if (hasLiveChicken) return 1200;
      if (hasEggs) return 250;
      return 60;
    },
    [selectedItems.length, hasPhysicalGoods, hasLiveChicken, hasEggs]
  );

  const submitOrder = useCallback(
    (input: CheckoutInput): ReceiptOrder => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const receiptNo = `INV-2026-${randomNum}`;
      const orderRef = `ORD-${randomNum}`;
      const shippingFee = getShippingFee(input.shippingMethod);
      const discountAmount = currentUser ? Math.round(subtotal * 0.05) : 0;
      const netTotal = Math.max(0, subtotal - discountAmount + shippingFee);
      const isDeposit = input.paymentMode === "deposit" && canUseDeposit;
      const depositPaid = isDeposit ? Math.round(netTotal * 0.3) : undefined;

      const trackingId = hasPhysicalGoods ? `CY-${randomNum}` : undefined;
      const newReceipt: ReceiptOrder = {
        receiptNo,
        orderRef,
        trackingId,
        issuedAt: "23 ธ.ค. 2569 • เมื่อสักครู่",
        status: isDeposit ? "deposit" : "paid",
        paymentMethod:
          input.paymentChannel === "promptpay"
            ? "PromptPay QR (ธนาคารกสิกรไทย)"
            : "โอนผ่านบัญชีธนาคาร (ไทยพาณิชย์)",
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        customerAddress:
          input.shippingMethod === "pickup"
            ? "รับสินค้าด้วยตนเองที่ Cyber Gamecock Farm (จ.พระนครศรีอยุธยา)"
            : input.customerAddress,
        memberCode: currentUser?.memberCode || "CF-GUEST",
        items: selectedItems.map((item) => ({
          id: item.id,
          code: item.code,
          name: item.name,
          categoryLabel: item.categoryLabel,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
        shippingFee,
        discountAmount,
        depositPaid,
        note:
          input.note ||
          (hasLiveChicken
            ? "จัดส่งด้วยรถตู้ควบคุมอุณหภูมิ แจ้งทะเบียนรถและเบอร์คนขับก่อนออกเดินทาง"
            : undefined),
      };

      if (typeof window !== "undefined") {
        try {
          const existingRaw = window.localStorage.getItem(CUSTOM_RECEIPTS_STORAGE_KEY);
          const existing = existingRaw ? (JSON.parse(existingRaw) as ReceiptOrder[]) : [];
          window.localStorage.setItem(
            CUSTOM_RECEIPTS_STORAGE_KEY,
            JSON.stringify([newReceipt, ...existing])
          );

          pushCustomNotification({
            title: `ออกใบเสร็จ ${receiptNo} เรียบร้อยแล้ว`,
            message: trackingId
              ? `คำสั่งซื้อ ${orderRef} เตรียมจัดส่งด้วยรหัสพัสดุ ${trackingId}`
              : `คำสั่งซื้อ ${orderRef} บันทึกเข้าระบบเรียบร้อยแล้ว`,
            category: trackingId ? "shipping" : "receipt",
            createdAt: "เมื่อสักครู่",
            memberCode: currentUser?.memberCode,
            actionType: trackingId ? "tracking" : "receipt",
            actionTarget: trackingId || receiptNo,
            actionLabel: trackingId ? `ติดตามพัสดุ ${trackingId}` : "เปิดดูใบเสร็จ",
          });

          if (trackingId) {
            const newTracking = {
              trackingId,
              orderRef,
              receiptNo,
              memberCode: currentUser?.memberCode || "CF-GUEST",
              recipientName: input.customerName,
              recipientPhone: input.customerPhone,
              itemDescription: selectedItems
                .map((i) => `${i.name} x${i.quantity}`)
                .join(", "),
              status: "เตรียมจัดส่ง" as const,
              origin: "ศูนย์กระจายพันธุ์ Cyber Farm (จ.พระนครศรีอยุธยา)",
              destination:
                input.shippingMethod === "pickup"
                  ? "นัดรับสินค้าที่หน้าฟาร์ม Cyber Gamecock (จ.พระนครศรีอยุธยา)"
                  : input.customerAddress,
              currentLocation: "รับคำสั่งซื้อเข้าระบบแล้ว กำลังเตรียมแพ็กและตรวจเช็กอุณหภูมิ",
              driverName: "รอจัดสรรรถตู้ควบคุมอุณหภูมิ",
              driverPhone: "02-888-9900",
              vehiclePlate: hasLiveChicken
                ? "รถตู้ควบคุมอุณหภูมิ VIP"
                : "รถขนส่งควบคุมอุณหภูมิมาตรฐาน",
              dispatchedAt: "กำลังจัดเตรียมรอบรถ",
              estArrival: input.shippingMethod === "pickup" ? "นัดรับที่ฟาร์ม" : "ภายใน 1-2 วันทำการ",
              vanTemp: hasLiveChicken ? "25.4 °C" : "24.5 °C",
            };
            const rawTrackings = window.localStorage.getItem("cyber_farm_custom_trackings");
            const existingTrackings = rawTrackings ? JSON.parse(rawTrackings) : [];
            window.localStorage.setItem(
              "cyber_farm_custom_trackings",
              JSON.stringify([newTracking, ...existingTrackings])
            );
          }
        } catch {
          // Ignore storage errors
        }
      }

      // Only remove the items that were checked out, keeping unselected items in cart (like Shopee)
      removeSelectedItems(true);
      toast.success(`ออกใบเสร็จเลขที่ ${receiptNo} เรียบร้อยแล้ว`, "สั่งซื้อสำเร็จ");
      return newReceipt;
    },
    [
      canUseDeposit,
      currentUser,
      getShippingFee,
      hasLiveChicken,
      hasPhysicalGoods,
      removeSelectedItems,
      selectedItems,
      subtotal,
    ]
  );

  return {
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
    hasEggs,
    hasPhysicalGoods,
    canUseDeposit,
    toastMessage: null as string | null,
    addItem,
    buyNow,
    addToCart,
    updateQuantity,
    removeItem,
    removeSelectedItems: () => removeSelectedItems(false),
    clearCart,
    toggleSelectItem,
    toggleSelectAll,
    selectAllItems,
    toggleSelectGroup,
    getShippingFee,
    submitOrder,
    clearToast: () => {},
  };
}
