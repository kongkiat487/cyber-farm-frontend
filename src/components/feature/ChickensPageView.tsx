"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChickenProduct } from "@/type/farmType";
import { farmService } from "@/service/farmService";
import { useCart } from "@/hook/useCart";
import { useChickenDetail } from "@/hook/useChickenDetail";
import { PageShell } from "./PageShell";
import { ChickenCard } from "./ChickenCard";
import { ChickenDetailModal } from "./ChickenDetailModal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { toChickenCartItem } from "@/utils/cartMapper";

type StatusFilter = "all" | "available" | "reserved";
type StyleFilter = "all" | "ม้าล่อ" | "เชิงบน" | "ป่าก๋อย";

export const ChickensPageView: React.FC = () => {
  const { cartCount, toastMessage, addItem, buyNow } = useCart();
  const chickenDetail = useChickenDetail();

  const [chickens, setChickens] = useState<ChickenProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [styleFilter, setStyleFilter] = useState<StyleFilter>("all");

  useEffect(() => {
    farmService
      .getChickenList()
      .then(setChickens)
      .finally(() => setIsLoading(false));
  }, []);

  const filteredChickens = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return chickens.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const matchesStyle =
        styleFilter === "all" ||
        item.fightStyle.includes(styleFilter) ||
        item.bloodline.includes(styleFilter);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.bloodline.toLowerCase().includes(query) ||
        item.fightStyle.toLowerCase().includes(query);
      return matchesStatus && matchesStyle && matchesQuery;
    });
  }, [chickens, searchQuery, statusFilter, styleFilter]);

  const openChickenModal = (chicken: ChickenProduct, initialTab: "info" | "video" = "info") => {
    chickenDetail.openDetail({
      id: chicken.id,
      code: chicken.code,
      name: chicken.name,
      breedType: chicken.bloodline,
      weight: chicken.weight,
      age: chicken.age,
      winCount: 3,
      fightingStyleDetail: chicken.fightStyle,
      price: chicken.price,
      status: chicken.status,
      images: [chicken.imageUrl],
    });
    if (initialTab === "video") {
      chickenDetail.setActiveTab("video");
    }
  };

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header Banner */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" size="sm">
                DNA Verified 100%
              </Badge>
              <Badge variant="success" size="sm">
                มีคลิปเตะเป้าทุกตัว
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              ไก่ชนมีชีวิตพร้อมขาย (Live Gamecocks)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              คัดสายเลือดแชมป์ระดับประเทศ ผ่านการทดสอบเชิงชนและการเตะเป้าจริง
              จัดส่งด้วยรถตู้ติดแอร์ควบคุมอุณหภูมิตลอดเส้นทาง
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 shrink-0">
            <div className="text-center pr-4 border-r border-slate-200">
              <div className="text-xl font-bold text-slate-900">{chickens.length}</div>
              <div className="text-[11px] text-slate-500">ทั้งหมดในระบบ</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-emerald-700">
                {chickens.filter((c) => c.status === "available").length}
              </div>
              <div className="text-[11px] text-slate-500">พร้อมส่งทันที</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Icon name="search" size={15} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อไก่ รหัส CF-XXX สายเลือด หรือเชิงชน..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {(
              [
                { id: "all", label: "สถานะ: ทั้งหมด" },
                { id: "available", label: "พร้อมส่ง" },
                { id: "reserved", label: "ติดจอง" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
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

        <div className="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-slate-100">
          <span className="text-slate-500 mr-1">แนวเชิงชน:</span>
          {(["all", "ม้าล่อ", "เชิงบน", "ป่าก๋อย"] as const).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setStyleFilter(style)}
              className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                styleFilter === style
                  ? "bg-amber-50 text-amber-800 border-amber-300 font-semibold"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {style === "all" ? "ทุกสายพันธุ์" : style}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl bg-white border border-slate-200 animate-pulse"
              />
            ))}
          </div>
        ) : filteredChickens.length === 0 ? (
          <div className="text-center py-14 rounded-xl bg-white border border-slate-200 space-y-2">
            <div className="flex justify-center text-slate-400">
              <Icon name="rooster" size={28} />
            </div>
            <p className="text-sm font-semibold text-slate-900">ไม่พบไก่ชนที่ตรงกับเงื่อนไข</p>
            <p className="text-xs text-slate-500">ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองดูนะครับ</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredChickens.map((chicken) => (
              <ChickenCard
                key={chicken.id}
                product={chicken}
                onClick={() => openChickenModal(chicken, "info")}
                onSelect={(item, sourceEl) => addItem(toChickenCartItem(item), 1, sourceEl)}
                onBuyNow={(item) => buyNow(toChickenCartItem(item))}
                onWatchVideo={(item) => openChickenModal(item, "video")}
              />
            ))}
          </div>
        )}
      </section>

      <ChickenDetailModal detailHook={chickenDetail} />
    </PageShell>
  );
};
