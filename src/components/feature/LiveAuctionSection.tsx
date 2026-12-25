"use client";

import React from "react";
import Link from "next/link";
import { AuctionCardItem } from "@/type/farmType";
import { formatCurrency, formatNumber } from "@/utils/formatNumber";
import { toast } from "@/utils/toast";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

export interface AuctionCardProps {
  code: string;
  title: string;
  currentBid: number;
  initialPrice: number;
  countdown: string;
  bloodline: string;
  weight: string;
  age: string;
  imageUrl: string;
  bidsCount: number;
  memberOnly?: boolean;
  onBid?: () => void;
  onWatchVideo?: () => void;
}

export const AuctionCard: React.FC<AuctionCardProps> = ({
  code,
  title,
  currentBid,
  initialPrice,
  countdown,
  bloodline,
  weight,
  age,
  imageUrl,
  bidsCount,
  memberOnly = true,
  onBid,
  onWatchVideo,
}) => {
  return (
    <div className="rounded-xl overflow-hidden bg-white border border-slate-200 flex flex-col group hover:border-slate-300 transition-colors text-slate-900">
      {/* Top Banner (Solid Flat) */}
      <div className="bg-slate-900 px-4 py-2 flex items-center justify-between text-xs font-medium text-white">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          <span>ห้องประมูลสด</span>
        </span>
        <span className="font-mono text-slate-300">{code}</span>
      </div>

      {/* Media Box */}
      <div className="relative h-52 bg-slate-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {memberOnly && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/95 text-slate-800 border border-slate-200 text-[11px] font-medium">
              <Icon name="lock" size={11} />
              <span>เฉพาะ Member</span>
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3">
          <Badge variant="danger" size="sm" className="bg-white/95">
            เหลือ {countdown}
          </Badge>
        </div>
      </div>

      {/* Details & Bidding panel */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <h3 className="font-bold text-sm text-slate-900 line-clamp-1 group-hover:text-amber-700 transition-colors">
            {title}
          </h3>
          <div className="text-xs text-slate-500">สายเลือด: {bloodline}</div>
          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span>น้ำหนัก {weight} • อายุ {age}</span>
            <span className="font-semibold text-slate-700">
              เคาะแล้ว {formatNumber(bidsCount)} ครั้ง
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div>
            <div className="text-[11px] text-slate-500">ราคาปัจจุบัน</div>
            <div className="text-lg font-bold text-amber-700">
              {formatCurrency(currentBid)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-500">ราคาเปิด</div>
            <div className="text-xs font-medium text-slate-700">
              {formatCurrency(initialPrice)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Button
            onClick={onBid}
            variant="amber"
            className="flex-1 font-semibold"
            size="sm"
          >
            <Icon name="gavel" size={14} />
            <span>เคาะสู้ราคา (+500)</span>
          </Button>
          <Button onClick={onWatchVideo} variant="outline" size="sm">
            <Icon name="play" size={13} />
            <span>ดูวิดีโอ</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export const LiveAuctionSection: React.FC<{ auctions?: AuctionCardItem[] }> = ({
  auctions = [],
}) => {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 text-slate-900 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-600" />
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              ห้องประมูลสดออนไลน์ (Live Auction)
            </h2>
            <Badge variant="danger" size="sm">
              เฉพาะ Member
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            เปิดประมูลสายพันธุ์ระดับท็อปฟาร์ม ผู้ใช้ทั่วไปดูได้แต่ต้องเป็นสมาชิกจึงจะเคาะราคาได้
          </p>
        </div>

        <Link
          href="/auctions"
          className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors"
        >
          <span>เข้าสู่ห้องประมูลทั้งหมด</span>
          <Icon name="arrowRight" size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {auctions.map((item) => (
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
            onBid={() => toast.success(`เคาะประมูล ${item.code} เรียบร้อย`, "เสนอราคาสำเร็จ")}
            onWatchVideo={() => toast.info(`กำลังเปิดวิดีโอ ${item.title}`)}
          />
        ))}
      </div>
    </div>
  );
};
