"use client";

import React, { useEffect, useMemo, useState } from "react";
import { EggProduct } from "@/type/farmType";
import { farmService } from "@/service/farmService";
import { useCart } from "@/hook/useCart";
import { formatCurrency } from "@/utils/formatNumber";
import { PageShell } from "./PageShell";
import { EggCard } from "./EggCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

type TierFilter = "all" | EggProduct["tier"];

const EGG_PACKAGE_OPTIONS = [
  { qty: 1, label: "ชุดทดลอง 1 ฟอง", discount: 0 },
  { qty: 3, label: "ชุดฟักมาตรฐาน 3 ฟอง (ลด 5%)", discount: 0.05 },
  { qty: 5, label: "ชุดยกคอก 5 ฟอง (ลด 10% + ฟรีวิตามิน)", discount: 0.1 },
] as const;

export const EggsPageView: React.FC = () => {
  const { cartCount, toastMessage, addToCart } = useCart();

  const [eggs, setEggs] = useState<EggProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [selectedEgg, setSelectedEgg] = useState<EggProduct | null>(null);
  const [selectedQty, setSelectedQty] = useState<number>(3);

  useEffect(() => {
    farmService
      .getEggList()
      .then(setEggs)
      .finally(() => setIsLoading(false));
  }, []);

  const filteredEggs = useMemo(() => {
    if (tierFilter === "all") return eggs;
    return eggs.filter((item) => item.tier === tierFilter);
  }, [eggs, tierFilter]);

  const activePackage =
    EGG_PACKAGE_OPTIONS.find((opt) => opt.qty === selectedQty) || EGG_PACKAGE_OPTIONS[0];
  const calculatedTotal = selectedEgg
    ? Math.round(selectedEgg.pricePerEgg * activePackage.qty * (1 - activePackage.discount))
    : 0;

  const handleConfirmReserve = () => {
    if (!selectedEgg) return;
    addToCart(1, `${selectedEgg.code} (${activePackage.qty} ฟอง)`);
    setSelectedEgg(null);
  };

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0b1917] via-[#111b2a] to-[#0f172a] border border-emerald-500/25 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" size="sm">
                รับประกันมีเชื้อ 100%
              </Badge>
              <Badge variant="warning" size="sm">
                แพ็กโฟมกันกระแทกสุญญากาศ
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              <span>🥚</span>
              <span>ไข่เชื้อสายเลือดแชมป์ (Champion Pedigree Eggs)</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              คัดสรรจากพ่อพันธุ์-แม่พันธุ์ระดับเงินล้าน ส่องตรวจเชื้อก่อนจัดส่งทุกฟอง
              เคลมฟรีทันทีหากพบไข่ไม่มีเชื้อหรือแตกระหว่างขนส่ง
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center bg-black/40 border border-gray-800 rounded-xl p-3 shrink-0">
            <div className="px-2">
              <div className="text-sm font-black text-emerald-400">1 ฟอง</div>
              <div className="text-[10px] text-gray-400">ราคาปกติ</div>
            </div>
            <div className="px-2 border-x border-gray-800">
              <div className="text-sm font-black text-amber-400">3 ฟอง</div>
              <div className="text-[10px] text-gray-400">ลดทันที 5%</div>
            </div>
            <div className="px-2">
              <div className="text-sm font-black text-rose-400">5 ฟอง</div>
              <div className="text-[10px] text-gray-400">ลด 10%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tier Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] border border-gray-800 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-400 mr-1">กรองตามเกรดคู่ผสม:</span>
          {(["all", "Tier VIP", "Tier 1", "Tier 2"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                tierFilter === tier
                  ? "bg-emerald-500 text-black border-emerald-400 font-bold"
                  : "bg-[#0b101b] text-gray-300 border-gray-800 hover:border-gray-700"
              }`}
            >
              {tier === "all" ? "ทุกเกรดคู่ผสม" : tier}
            </button>
          ))}
        </div>

        <span className="text-xs text-gray-400">
          พบทั้งหมด <b className="text-emerald-400">{filteredEggs.length}</b> คู่ผสม
        </span>
      </section>

      {/* Eggs Grid */}
      <section>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl bg-[#131a29] border border-gray-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEggs.map((egg) => (
              <EggCard
                key={egg.id}
                egg={egg}
                onReserve={(item) => {
                  setSelectedEgg(item);
                  setSelectedQty(Math.min(3, item.availableCount) >= 3 ? 3 : 1);
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Tier Package Selection Modal */}
      <Modal
        isOpen={Boolean(selectedEgg)}
        onClose={() => setSelectedEgg(null)}
        title={selectedEgg ? `จองไข่เชื้อ ${selectedEgg.code}` : "จองไข่เชื้อ"}
        footer={
          selectedEgg ? (
            <>
              <div>
                <div className="text-[11px] text-gray-500">ยอดรวมแพ็กเกจ</div>
                <div className="text-xl font-black text-emerald-600">
                  {formatCurrency(calculatedTotal)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedEgg(null)}>
                  ยกเลิก
                </Button>
                <Button variant="amber" size="sm" onClick={handleConfirmReserve}>
                  ยืนยันเพิ่มลงตะกร้า
                </Button>
              </div>
            </>
          ) : null
        }
      >
        {selectedEgg && (
          <div className="space-y-4 text-xs text-gray-700">
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
              <div className="font-bold text-sm text-gray-900">{selectedEgg.pairName}</div>
              <div>พ่อพันธุ์: {selectedEgg.fatherBloodline}</div>
              <div>แม่พันธุ์: {selectedEgg.motherBloodline}</div>
              <div className="text-emerald-700 font-semibold pt-1">
                อัตราฟักรับประกัน {selectedEgg.guaranteeRate} | คงเหลือ {selectedEgg.availableCount} ฟอง
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-gray-900">เลือกจำนวนฟอง (Tier Package):</div>
              <div className="space-y-2">
                {EGG_PACKAGE_OPTIONS.map((pkg) => {
                  const disabled = pkg.qty > selectedEgg.availableCount;
                  const price = Math.round(
                    selectedEgg.pricePerEgg * pkg.qty * (1 - pkg.discount)
                  );
                  return (
                    <button
                      key={pkg.qty}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSelectedQty(pkg.qty)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                        disabled
                          ? "opacity-40 cursor-not-allowed bg-gray-100 border-gray-200"
                          : selectedQty === pkg.qty
                          ? "border-amber-500 bg-amber-50 ring-2 ring-amber-400/30 cursor-pointer"
                          : "border-gray-200 hover:border-gray-300 cursor-pointer"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-gray-900">{pkg.label}</div>
                        {disabled && (
                          <div className="text-[10px] text-rose-500">
                            จำนวนไข่คงเหลือไม่เพียงพอ
                          </div>
                        )}
                      </div>
                      <div className="font-extrabold text-sm text-amber-600">
                        {formatCurrency(price)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageShell>
  );
};
