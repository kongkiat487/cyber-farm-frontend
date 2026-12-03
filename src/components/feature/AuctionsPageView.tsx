"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AuctionCardItem } from "@/type/farmType";
import { farmService } from "@/service/farmService";
import { useCart } from "@/hook/useCart";
import { formatCurrency } from "@/utils/formatNumber";
import { PageShell } from "./PageShell";
import { AuctionCard } from "./LiveAuctionSection";
import { Badge } from "@/components/ui/Badge";

type AuctionStatusFilter = "all" | AuctionCardItem["status"];

interface BidLogItem {
  id: string;
  code: string;
  bidder: string;
  amount: number;
  timeLabel: string;
}

export const AuctionsPageView: React.FC = () => {
  const { cartCount, toastMessage } = useCart();

  const [auctions, setAuctions] = useState<AuctionCardItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<AuctionStatusFilter>("all");
  const [bidNotice, setBidNotice] = useState<string | null>(null);
  const [bidLogs, setBidLogs] = useState<BidLogItem[]>([
    {
      id: "log-1",
      code: "AUC-001",
      bidder: "ซุ้มพยัคฆ์ชลบุรี",
      amount: 32000,
      timeLabel: "เมื่อสักครู่",
    },
    {
      id: "log-2",
      code: "AUC-002",
      bidder: "คุณสมชาย VIP",
      amount: 28500,
      timeLabel: "2 นาทีที่แล้ว",
    },
  ]);

  useEffect(() => {
    farmService
      .getAuctionList()
      .then(setAuctions)
      .finally(() => setIsLoading(false));
  }, []);

  const filteredAuctions = useMemo(() => {
    if (statusFilter === "all") return auctions;
    return auctions.filter((item) => item.status === statusFilter);
  }, [auctions, statusFilter]);

  const handlePlaceBid = (item: AuctionCardItem) => {
    if (item.status !== "live") {
      setBidNotice(`รายการ ${item.code} ยังไม่เปิดให้เคาะราคาในขณะนี้`);
      return;
    }

    const nextBid = item.currentBid + 500;
    setAuctions((prev) =>
      prev.map((auc) =>
        auc.id === item.id
          ? { ...auc, currentBid: nextBid, bidsCount: auc.bidsCount + 1 }
          : auc
      )
    );

    setBidLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        code: item.code.replace("รหัส ", ""),
        bidder: "คุณ (Member)",
        amount: nextBid,
        timeLabel: "เมื่อสักครู่",
      },
      ...prev.slice(0, 7),
    ]);

    setBidNotice(`เคาะราคา ${item.code} สำเร็จที่ ${formatCurrency(nextBid)}!`);
  };

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#351016] via-[#1a121d] to-[#0f1422] border border-rose-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <Badge variant="danger" size="sm">
                LIVE AUCTION ROOM
              </Badge>
              <Badge variant="warning" size="sm">
                🔒 สิทธิ์เฉพาะ Member
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              <span>🔨</span>
              <span>ห้องประมูลสดออนไลน์ (Cyber Gamecock Auction)</span>
            </h1>
            <p className="text-xs sm:text-sm text-rose-100/80 max-w-2xl">
              เปิดประมูลไก่ชนสายพันธุ์ระดับท็อปฟาร์ม เคาะเพิ่มครั้งละ 500 บาท
              ทุกตัวมีคลิปเตะเป้าและใบรับรองสายเลือด DNA 3 รุ่น
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 shrink-0">
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold shadow-lg transition-colors"
            >
              เข้าสู่ระบบเพื่อยืนยันสิทธิ์ Member
            </Link>
          </div>
        </div>
      </section>

      {bidNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center justify-between">
          <span>✅ {bidNotice}</span>
          <button
            type="button"
            onClick={() => setBidNotice(null)}
            className="text-gray-400 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <section className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] border border-gray-800 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {(
            [
              { id: "all", label: "ทั้งหมด" },
              { id: "live", label: "🔴 กำลังเปิดประมูล (Live)" },
              { id: "upcoming", label: "⏳ รอเปิดรอบประมูล" },
              { id: "ended", label: "🏁 ปิดการประมูลแล้ว" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-rose-600 text-white border-rose-500 font-bold"
                  : "bg-[#0b101b] text-gray-300 border-gray-800 hover:border-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-gray-400">
          แสดง <b className="text-rose-400">{filteredAuctions.length}</b> รายการ
        </span>
      </section>

      {/* Main Content Grid + Live Bid Feed */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-96 rounded-xl bg-[#131a29] border border-gray-800 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredAuctions.map((item) => (
                <AuctionCard
                  key={item.id}
                  code={item.code}
                  title={item.title}
                  currentBid={item.currentBid}
                  initialPrice={item.initialPrice}
                  countdown={item.countdown}
                  bloodline={item.bloodline}
                  weight={item.weight}
                  age={item.age}
                  imageUrl={item.imageUrl}
                  bidsCount={item.bidsCount}
                  onBid={() => handlePlaceBid(item)}
                  onWatchVideo={() => alert(`กำลังเปิดวิดีโอคลิปเตะเป้าของ ${item.title}`)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Live Bid History & Rules */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-[#111827] border border-gray-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>ความเคลื่อนไหวราคาล่าสุด</span>
              </h2>
              <span className="text-[10px] text-gray-400">Real-time</span>
            </div>

            <div className="space-y-2.5">
              {bidLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#0b101b] border border-gray-800/80 text-xs"
                >
                  <div>
                    <div className="font-bold text-white">{log.bidder}</div>
                    <div className="text-[10px] text-gray-400">
                      {log.code} • {log.timeLabel}
                    </div>
                  </div>
                  <div className="font-extrabold text-amber-400">
                    {formatCurrency(log.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#111827] border border-gray-800 p-5 space-y-3 text-xs">
            <h3 className="font-bold text-white text-sm">📌 กติกาการประมูล Cyber Farm</h3>
            <ul className="space-y-2 text-gray-400 list-disc list-inside leading-relaxed">
              <li>สมาชิกสามารถเคาะราคาเพิ่มขั้นต่ำครั้งละ 500 บาท</li>
              <li>ผู้ชนะการประมูลมัดจำ 30% ภายใน 24 ชั่วโมงหลังปิดประมูล</li>
              <li>รับประกันสายเลือดแท้พร้อมส่งรถตู้ควบคุมอุณหภูมิทั่วไทย</li>
            </ul>
          </div>
        </aside>
      </section>
    </PageShell>
  );
};
