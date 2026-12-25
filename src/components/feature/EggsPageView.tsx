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
import { toEggCartItem } from "@/utils/cartMapper";

type TierFilter = "all" | EggProduct["tier"];

const EGG_PACKAGE_OPTIONS = [
  { qty: 1, label: "ชุดทดลอง 1 ฟอง", discount: 0 },
  { qty: 3, label: "ชุดฟักมาตรฐาน 3 ฟอง (ลด 5%)", discount: 0.05 },
  { qty: 5, label: "ชุดยกคอก 5 ฟอง (ลด 10% + ฟรีวิตามิน)", discount: 0.1 },
] as const;

export const EggsPageView: React.FC = () => {
  const { cartCount, toastMessage, addItem, buyNow } = useCart();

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

  const buildPackageItem = () => {
    if (!selectedEgg) return null;
    const discountedUnit = Math.round(
      selectedEgg.pricePerEgg * (1 - activePackage.discount)
    );
    return {
      id: `${selectedEgg.id}-pkg-${activePackage.qty}`,
      code: selectedEgg.code,
      name: `${selectedEgg.pairName} (ชุด ${activePackage.qty} ฟอง)`,
      categoryLabel: "ไข่เชื้อพร้อมเพาะ",
      itemType: "egg" as const,
      unitPrice: discountedUnit * activePackage.qty,
      imageUrl: selectedEgg.imageUrl,
      subtitle: `${selectedEgg.tier} • ${activePackage.label}`,
    };
  };

  const handleConfirmReserve = (sourceEl?: HTMLElement | null) => {
    const pkgItem = buildPackageItem();
    if (!pkgItem) return;
    addItem(pkgItem, 1, sourceEl);
    setSelectedEgg(null);
  };

  const handleBuyPackageNow = () => {
    const pkgItem = buildPackageItem();
    if (!pkgItem) return;
    setSelectedEgg(null);
    buyNow(pkgItem, 1);
  };

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header Banner */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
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
            <h1 className="text-2xl font-bold text-slate-900">
              ไข่เชื้อสายเลือดแชมป์ (Champion Pedigree Eggs)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              คัดสรรจากพ่อพันธุ์-แม่พันธุ์ระดับเงินล้าน ส่องตรวจเชื้อก่อนจัดส่งทุกฟอง
              เคลมฟรีทันทีหากพบไข่ไม่มีเชื้อหรือแตกระหว่างขนส่ง
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 border border-slate-200 rounded-xl p-3 shrink-0">
            <div className="px-2">
              <div className="text-sm font-bold text-slate-900">1 ฟอง</div>
              <div className="text-[11px] text-slate-500">ราคาปกติ</div>
            </div>
            <div className="px-2 border-x border-slate-200">
              <div className="text-sm font-bold text-amber-700">3 ฟอง</div>
              <div className="text-[11px] text-slate-500">ลดทันที 5%</div>
            </div>
            <div className="px-2">
              <div className="text-sm font-bold text-emerald-700">5 ฟอง</div>
              <div className="text-[11px] text-slate-500">ลด 10%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tier Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 mr-1">กรองตามเกรดคู่ผสม:</span>
          {(["all", "Tier VIP", "Tier 1", "Tier 2"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                tierFilter === tier
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tier === "all" ? "ทุกเกรดคู่ผสม" : tier}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500">
          พบทั้งหมด <b className="text-slate-900">{filteredEggs.length}</b> คู่ผสม
        </span>
      </section>

      {/* Eggs Grid */}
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
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEggs.map((egg) => (
              <EggCard
                key={egg.id}
                egg={egg}
                onReserve={(item) => {
                  setSelectedEgg(item);
                  setSelectedQty(Math.min(3, item.availableCount) >= 3 ? 3 : 1);
                }}
                onBuyNow={(item) => buyNow(toEggCartItem(item))}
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
                <div className="text-xs text-slate-500">ยอดรวมแพ็กเกจ</div>
                <div className="text-xl font-bold text-slate-900">
                  {formatCurrency(calculatedTotal)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedEgg(null)}>
                  ยกเลิก
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={(e) => {
                    const modalEl = e.currentTarget.closest(".rounded-2xl") as HTMLElement | null;
                    handleConfirmReserve(modalEl || e.currentTarget);
                  }}
                >
                  เพิ่มลงตะกร้า
                </Button>
                <Button variant="amber" size="sm" onClick={handleBuyPackageNow}>
                  ซื้อเลย
                </Button>
              </div>
            </>
          ) : null
        }
      >
        {selectedEgg && (
          <div className="p-6 space-y-4 text-xs text-slate-700">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-sm text-slate-900">{selectedEgg.pairName}</div>
              <div>พ่อพันธุ์: {selectedEgg.fatherBloodline}</div>
              <div>แม่พันธุ์: {selectedEgg.motherBloodline}</div>
              <div className="text-emerald-700 font-semibold pt-1">
                อัตราฟักรับประกัน {selectedEgg.guaranteeRate} • คงเหลือ {selectedEgg.availableCount} ฟอง
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-900">เลือกจำนวนฟอง (Tier Package):</div>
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
                      className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-colors ${
                        disabled
                          ? "opacity-40 cursor-not-allowed bg-slate-50 border-slate-200"
                          : selectedQty === pkg.qty
                          ? "border-amber-600 bg-amber-50 cursor-pointer"
                          : "border-slate-200 hover:border-slate-300 cursor-pointer"
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{pkg.label}</div>
                        {disabled && (
                          <div className="text-[11px] text-rose-600">
                            จำนวนไข่คงเหลือไม่เพียงพอ
                          </div>
                        )}
                      </div>
                      <div className="font-bold text-sm text-amber-700">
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
