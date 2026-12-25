"use client";

import React from "react";
import Link from "next/link";
import { useStorefront } from "@/hook/useStorefront";
import { useChickenDetail } from "@/hook/useChickenDetail";
import { PageShell } from "./PageShell";
import { HeroBanner } from "./HeroBanner";
import { CategorySection } from "./CategorySection";
import { LiveAuctionSection } from "./LiveAuctionSection";
import { ChickenCard } from "./ChickenCard";
import { EggCard } from "./EggCard";
import { MedicalCard } from "./MedicalCard";
import { LiveTrackingSection } from "./LiveTrackingSection";
import { ChickenDetailModal } from "./ChickenDetailModal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import {
  toChickenCartItem,
  toEggCartItem,
  toMedicalCartItem,
} from "@/utils/cartMapper";

export const StorefrontView: React.FC = () => {
  const {
    cartCount,
    toastMessage,
    chickenList,
    eggList,
    medicalList,
    auctionList,
    addItem,
    buyNow,
  } = useStorefront();

  const chickenDetail = useChickenDetail();

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* SECTION 1: Hero Banner */}
      <section id="hero">
        <HeroBanner
          onPrimaryAction={() => {
            document.getElementById("live-chickens")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSecondaryAction={() => {
            document.getElementById("eggs")?.scrollIntoView({ behavior: "smooth" });
          }}
          onMemberAction={() => {
            document.getElementById("auction")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </section>

      {/* SECTION 2: Category Hub */}
      <section id="categories">
        <CategorySection />
      </section>

      {/* SECTION 3: Live Auction Room */}
      <section id="auction" className="scroll-mt-20">
        <LiveAuctionSection auctions={auctionList.slice(0, 2)} />
      </section>

      {/* SECTION 4: Live Chickens */}
      <section id="live-chickens" className="space-y-4 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                ไก่ชนมีชีวิตพร้อมขาย (Live Gamecocks)
              </h2>
              <Badge variant="warning" size="sm">
                มีคลิปเตะเป้าทุกตัว
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              คัดเกรดพิเศษผ่านการเตะเป้าทดสอบเชิงชน รับประกันสายเลือดตรงปกทุกตัว
            </p>
          </div>
          <Link
            href="/chickens"
            className="text-xs text-amber-700 hover:text-amber-800 font-semibold inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>ดูไก่ชนทั้งหมด ({chickenList.length})</span>
            <Icon name="arrowRight" size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {chickenList.slice(0, 3).map((chicken) => (
            <ChickenCard
              key={chicken.id}
              product={chicken}
              onClick={() => {
                chickenDetail.openDetail({
                  id: chicken.id,
                  code: chicken.code,
                  name: chicken.name,
                  breedType: chicken.bloodline,
                  weight: chicken.weight,
                  age: chicken.age,
                  winCount: 3,
                  price: chicken.price,
                  status: chicken.status,
                  images: [chicken.imageUrl],
                });
              }}
              onSelect={(item, sourceEl) => addItem(toChickenCartItem(item), 1, sourceEl)}
              onBuyNow={(item) => buyNow(toChickenCartItem(item))}
              onWatchVideo={(item) => {
                chickenDetail.openDetail({
                  id: item.id,
                  code: item.code,
                  name: item.name,
                  breedType: item.bloodline,
                  weight: item.weight,
                  age: item.age,
                  winCount: 3,
                  price: item.price,
                  status: item.status,
                  images: [item.imageUrl],
                });
                chickenDetail.setActiveTab("video");
              }}
            />
          ))}
        </div>
      </section>

      {/* SECTION 5: Champion Egg Breeding Pairs */}
      <section id="eggs" className="space-y-4 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                ไข่เชื้อสายเลือดแชมป์ (Champion Pedigree Eggs)
              </h2>
              <Badge variant="success" size="sm">
                รับประกันมีเชื้อ 100%
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              ผสมจากพ่อ-แม่พันธุ์เงินล้านชั้นยอด จัดส่งในกล่องโฟมกันกระแทกสุญญากาศ
            </p>
          </div>
          <Link
            href="/eggs"
            className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>ดูคู่ผสมทั้งหมด ({eggList.length})</span>
            <Icon name="arrowRight" size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {eggList.slice(0, 3).map((egg) => (
            <EggCard
              key={egg.id}
              egg={egg}
              onReserve={(item, sourceEl) => addItem(toEggCartItem(item), 1, sourceEl)}
              onBuyNow={(item) => buyNow(toEggCartItem(item))}
            />
          ))}
        </div>
      </section>

      {/* SECTION 6: Farm Equipment & Medical */}
      <section id="medical" className="space-y-4 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              อุปกรณ์ & เวชภัณฑ์มาตรฐานฟาร์ม (Farm Supplies)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              ยาสมุนไพรบำรุงกำลัง วิตามิน และอุปกรณ์ฝึกซ้อมเกรดบ่อนชนมาตรฐาน
            </p>
          </div>
          <Link
            href="/equipments"
            className="text-xs text-slate-700 hover:text-slate-900 font-semibold inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>ดูเวชภัณฑ์ทั้งหมด ({medicalList.length})</span>
            <Icon name="arrowRight" size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {medicalList.slice(0, 4).map((med) => (
            <MedicalCard
              key={med.id}
              product={med}
              onAddToCart={(item, sourceEl) => addItem(toMedicalCartItem(item), 1, sourceEl)}
              onBuyNow={(item) => buyNow(toMedicalCartItem(item))}
            />
          ))}
        </div>
      </section>

      {/* SECTION 7: Live Climate Van Tracking */}
      <section id="tracking" className="scroll-mt-20">
        <LiveTrackingSection />
      </section>

      {/* Chicken Detail Modal */}
      <ChickenDetailModal detailHook={chickenDetail} />
    </PageShell>
  );
};
