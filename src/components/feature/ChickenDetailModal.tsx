"use client";

import React from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useChickenDetail } from "@/hook/useChickenDetail";
import { useCart } from "@/hook/useCart";
import { formatNumber } from "@/utils/formatNumber";
import { PedigreeSection } from "@/components/feature/PedigreeSection";

export interface ChickenDetailModalProps {
  detailHook?: ReturnType<typeof useChickenDetail>;
}

export const ChickenDetailModal: React.FC<ChickenDetailModalProps> = ({
  detailHook,
}) => {
  const defaultHook = useChickenDetail();
  const { addItem, buyNow } = useCart();
  const {
    chicken,
    isOpen,
    activeTab,
    selectedImageIndex,
    depositAmount,
    setActiveTab,
    closeDetail,
    selectImage,
    handleShare,
  } = detailHook || defaultHook;

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeDetail}
      onShare={handleShare}
      headerBadge={
        <div className="bg-slate-900 text-white font-bold text-xs px-2.5 py-1 rounded-md tracking-wider">
          {chicken.code}
        </div>
      }
      title={
        <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {chicken.name}
        </span>
      }
      footer={
        <>
          <div>
            <div className="text-xs text-slate-500 font-medium">ราคาจำหน่าย</div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-bold text-amber-700 tracking-tight">
                ฿{formatNumber(chicken.price)}
              </span>
              <span className="text-xs text-slate-500">
                (มัดจำ {Math.round(chicken.depositRate * 100)}%: ฿{formatNumber(depositAmount)})
              </span>
            </div>
          </div>

          <div>
            {chicken.status === "reserved" ? (
              <div className="px-4 py-2 bg-slate-100 text-slate-700 border border-slate-200 font-medium rounded-lg text-xs sm:text-sm select-none">
                มีผู้จองแล้ว (กำลังรอชำระ)
              </div>
            ) : chicken.status === "available" ? (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="md"
                  className="font-semibold text-xs sm:text-sm px-4"
                  onClick={(e) => {
                    const modalEl = e.currentTarget.closest(".rounded-2xl") as HTMLElement | null;
                    addItem(
                      {
                        id: chicken.id,
                        code: chicken.code,
                        name: chicken.name,
                        categoryLabel: "ไก่ชนมีชีวิต",
                        itemType: "chicken",
                        unitPrice: chicken.price,
                        imageUrl: chicken.images[0],
                        subtitle: `${chicken.breedType} • นน. ${chicken.weight}`,
                        isDepositEligible: true,
                      },
                      1,
                      modalEl || e.currentTarget
                    );
                    closeDetail();
                  }}
                >
                  <Icon name="cart" size={14} />
                  <span>เพิ่มลงตะกร้า</span>
                </Button>
                <Button
                  variant="amber"
                  size="md"
                  className="font-semibold text-xs sm:text-sm px-5"
                  onClick={() => {
                    buyNow({
                      id: chicken.id,
                      code: chicken.code,
                      name: chicken.name,
                      categoryLabel: "ไก่ชนมีชีวิต",
                      itemType: "chicken",
                      unitPrice: chicken.price,
                      imageUrl: chicken.images[0],
                      subtitle: `${chicken.breedType} • นน. ${chicken.weight}`,
                      isDepositEligible: true,
                    });
                    closeDetail();
                  }}
                >
                  ซื้อเลย (มัดจำ ฿{formatNumber(depositAmount)})
                </Button>
              </div>
            ) : (
              <div className="px-4 py-2 bg-slate-100 text-slate-500 rounded-lg text-xs sm:text-sm font-medium">
                ปิดการขายแล้ว
              </div>
            )}
          </div>
        </>
      }
    >
      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-6 px-6 border-b border-slate-100 text-xs sm:text-sm font-medium">
        <button
          type="button"
          onClick={() => setActiveTab("info")}
          className={`py-3.5 flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
            activeTab === "info"
              ? "border-amber-600 text-amber-700 font-semibold"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Icon name="info" size={15} />
          <span>ข้อมูลทั่วไปและรูปถ่าย</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("pedigree")}
          className={`py-3.5 flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
            activeTab === "pedigree"
              ? "border-amber-600 text-amber-700 font-semibold"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Icon name="gitBranch" size={15} />
          <span>ผังสายเลือด 3 รุ่น</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("video")}
          className={`py-3.5 flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
            activeTab === "video"
              ? "border-amber-600 text-amber-700 font-semibold"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Icon name="play" size={15} />
          <span>คลิปวิดีโอเตะเป้า</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === "info" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chicken.images[selectedImageIndex] || chicken.images[0]}
                  alt={chicken.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 right-2.5 bg-slate-900/90 px-2.5 py-1 rounded text-[10px] text-white flex items-center gap-1.5">
                  <span className="font-semibold text-amber-300">CYBER GAMECOCK</span>
                  <span className="text-slate-300">{chicken.code}</span>
                  <span className="text-emerald-300 font-bold text-[9px] bg-emerald-500/20 px-1 rounded">
                    VERIFIED
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {chicken.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectImage(idx)}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? "border-amber-600"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {chicken.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200"
                  >
                    {tag.replace("★ ", "")}
                  </span>
                ))}
                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                  {chicken.breedType}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                    <Icon name="scale" size={13} />
                    <span>น้ำหนัก</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {chicken.weight}
                  </div>
                </div>

                <div className="border-x border-slate-200">
                  <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                    <Icon name="calendar" size={13} />
                    <span>อายุ</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {chicken.age}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                    <Icon name="award" size={13} />
                    <span>สถิติไฟต์</span>
                  </div>
                  <div className="text-sm font-bold text-amber-700 mt-0.5">
                    ชนะ {chicken.winCount} ไฟต์
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-1">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Icon name="bolt" size={14} className="text-amber-600" />
                  <span>{chicken.fightingStyleTitle}</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {chicken.fightingStyleDetail}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Icon name="check" size={14} className="text-emerald-600" />
                  <span>ประวัติไฟต์การชนที่ผ่านมา</span>
                </div>

                <div className="space-y-1.5">
                  {chicken.fightHistory.map((fh) => (
                    <div
                      key={fh.id}
                      className={`px-3 py-2 rounded-lg text-xs flex items-center justify-between border ${
                        fh.isHighlight
                          ? "bg-amber-50 border-amber-200 text-slate-900 font-semibold"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>{fh.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Icon name="truck" size={14} className="text-slate-600" />
                  <span>การจัดส่งสัตว์เลี้ยงมีชีวิต (Live Animal Transport)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {chicken.transportInfo}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "pedigree" && (
          <div className="py-2">
            <PedigreeSection
              pedigree={
                chicken.pedigree ?? {
                  id: `ped-${chicken.id}`,
                  cockName: `${chicken.name} (${chicken.code})`,
                  generation: `สายพันธุ์ ${chicken.breedType} (F3 Pedigree)`,
                  father: "พยัคฆ์พันล้าน (แชมป์ 4.4M)",
                  mother: "แม่ดาวประกายพรึก (ธิดาหยกคีรี)",
                  grandfather: "เจ้าหยกคีรี (ยอดสถิติไร้พ่าย)",
                  grandmother: "แม่นวลจันทร์ (สายยอดมงคล)",
                  championships: chicken.tags.slice(0, 3),
                  dnaVerified: true,
                }
              }
            />
          </div>
        )}

        {activeTab === "video" && (
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 flex flex-col items-center justify-center text-white space-y-3 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <Icon name="play" size={22} className="text-white" />
            </div>
            <div className="font-bold text-base">คลิปเตะเป้าและทดสอบเชิงชน</div>
            <p className="text-xs text-slate-300 max-w-md">
              รับชมคลิปวิดีโอความคมชัดสูง Full HD บันทึกจากสนามซ้อมมาตรฐาน
            </p>
            <Button
              variant="amber"
              size="sm"
              onClick={() => window.open(chicken.videoUrl, "_blank")}
            >
              เปิดดูคลิปวิดีโอ (YouTube)
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};
