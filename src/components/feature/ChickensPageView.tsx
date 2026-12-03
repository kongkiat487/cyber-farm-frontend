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

type StatusFilter = "all" | "available" | "reserved";
type StyleFilter = "all" | "ม้าล่อ" | "เชิงบน" | "ป่าก๋อย";

export const ChickensPageView: React.FC = () => {
  const { cartCount, toastMessage, addToCart } = useCart();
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
      <section className="rounded-2xl bg-gradient-to-br from-[#0d1424] via-[#131b2e] to-[#231911] border border-amber-500/20 p-6 sm:p-8 shadow-xl">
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
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              <span>🐓</span>
              <span>ไก่ชนมีชีวิตพร้อมขาย (Live Gamecocks)</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              คัดสายเลือดแชมป์ระดับประเทศ ผ่านการทดสอบเชิงชนและการเตะเป้าจริง
              จัดส่งด้วยรถตู้ติดแอร์ควบคุมอุณหภูมิตลอดเส้นทาง
            </p>
          </div>

          <div className="flex items-center gap-3 bg-black/40 border border-gray-800 rounded-xl px-4 py-3 shrink-0">
            <div className="text-center pr-3 border-r border-gray-800">
              <div className="text-xl font-black text-amber-400">{chickens.length}</div>
              <div className="text-[11px] text-gray-400">ทั้งหมดในระบบ</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-black text-emerald-400">
                {chickens.filter((c) => c.status === "available").length}
              </div>
              <div className="text-[11px] text-gray-400">พร้อมส่งทันที</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="rounded-2xl bg-[#111827] border border-gray-800 p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
              🔍
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อไก่ รหัส CF-XXX สายเลือด หรือเชิงชน..."
              className="w-full bg-[#0b101b] border border-gray-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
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
                    ? "bg-amber-500 text-black border-amber-400 font-bold"
                    : "bg-[#0b101b] text-gray-300 border-gray-800 hover:border-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] pt-1 border-t border-gray-800/80">
          <span className="text-gray-400 mr-1">แนวเชิงชน:</span>
          {(["all", "ม้าล่อ", "เชิงบน", "ป่าก๋อย"] as const).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setStyleFilter(style)}
              className={`px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                styleFilter === style
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                  : "bg-gray-900/60 text-gray-400 border-gray-800 hover:text-gray-200"
              }`}
            >
              {style === "all" ? "ทุกสายพันธุ์" : style}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="space-y-4">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl bg-[#131a29] border border-gray-800 animate-pulse"
              />
            ))}
          </div>
        ) : filteredChickens.length === 0 ? (
          <div className="text-center py-14 rounded-2xl bg-[#111827] border border-gray-800 space-y-2">
            <div className="text-3xl">🐓</div>
            <p className="text-sm font-semibold text-white">ไม่พบไก่ชนที่ตรงกับเงื่อนไข</p>
            <p className="text-xs text-gray-400">ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองดูนะครับ</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChickens.map((chicken) => (
              <ChickenCard
                key={chicken.id}
                product={chicken}
                onClick={() => openChickenModal(chicken, "info")}
                onSelect={(item) => addToCart(1, `${item.code} ${item.name}`)}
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
