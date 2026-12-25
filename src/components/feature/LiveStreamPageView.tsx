"use client";

import React, { useEffect, useState } from "react";
import { LiveStreamItem, LiveTicketPass } from "@/type/farmType";
import { farmService } from "@/service/farmService";
import { useCart } from "@/hook/useCart";
import { formatCurrency, formatNumber } from "@/utils/formatNumber";
import { PageShell } from "./PageShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const LiveStreamPageView: React.FC = () => {
  const { cartCount, toastMessage, addItem } = useCart();

  const [streams, setStreams] = useState<LiveStreamItem[]>([]);
  const [tickets, setTickets] = useState<LiveTicketPass[]>([]);
  const [activeStream, setActiveStream] = useState<LiveStreamItem | null>(null);
  const [cameraAngle, setCameraAngle] = useState<"wide" | "closeup">("wide");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { id: "c1", user: "ซุ้มเพชรน้ำเอก", text: "พายุจูเนียร์แข้งหน้าคมมากครับคู่นี้" },
    { id: "c2", user: "เสี่ยบอล ชลบุรี", text: "จังหวะออกแข้งไวเหมือนตัวพ่อเลย" },
    { id: "c3", user: "แอดมินฟาร์ม", text: "ยินดีต้อนรับสมาชิกทุกท่าน สลับมุมกล้อง 2 ดูเชิงชัดๆ ได้เลยครับ" },
  ]);

  useEffect(() => {
    Promise.all([
      farmService.getLiveStreamList(),
      farmService.getLiveTicketPasses(),
    ]).then(([streamList, ticketList]) => {
      setStreams(streamList);
      setTickets(ticketList);
      setActiveStream(streamList[0] || null);
    });
  }, []);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, user: "คุณ (Member)", text: trimmed },
    ]);
    setChatInput("");
  };

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="danger" pulse size="sm">
                CYBER ARENA LIVE
              </Badge>
              <Badge variant="neutral" size="sm">
                Full HD 1080p
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              ถ่ายทอดสดสนามชน & คลิปคัดเกรดเตะเป้า
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              รับชมการทดสอบเชิงชนสดจากสนามซ้อมมาตรฐาน สลับมุมกล้องได้อิสระ
              พร้อมคลังคลิปเตะเป้าย้อนหลังสำหรับสมาชิก
            </p>
          </div>

          {activeStream && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-right shrink-0">
              <div className="text-base font-bold text-slate-900 flex items-center justify-end gap-1.5">
                <Icon name="eye" size={16} className="text-rose-600" />
                <span>{formatNumber(activeStream.viewersCount)} กำลังรับชม</span>
              </div>
              <div className="text-xs text-slate-500">{activeStream.arena}</div>
            </div>
          )}
        </div>
      </section>

      {/* Main Live Stage + Chat */}
      {activeStream && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Video Stage */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-white border border-slate-200 flex flex-col">
            <div className="relative aspect-video bg-slate-900 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeStream.thumbnailUrl}
                alt={activeStream.title}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  cameraAngle === "closeup" ? "scale-110" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-slate-900/35" />

              {/* Top Overlay */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-rose-600 text-white text-[11px] font-semibold">
                    {activeStream.status === "live"
                      ? "LIVE"
                      : activeStream.status === "upcoming"
                      ? "UPCOMING"
                      : "REPLAY HD"}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-900/85 text-white text-[11px]">
                    {cameraAngle === "wide" ? "กล้อง 1: มุมกว้าง" : "กล้อง 2: โคลสอัพ"}
                  </span>
                </div>

                <span className="px-2.5 py-1 rounded bg-white/95 text-slate-900 text-[11px] font-semibold">
                  {activeStream.stakeLabel}
                </span>
              </div>

              {/* Bottom Overlay */}
              <div className="absolute bottom-3 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="bg-slate-900/85 px-3.5 py-2.5 rounded-xl text-white">
                  <div className="text-[11px] text-amber-300 font-semibold">
                    {activeStream.matchup}
                  </div>
                  <h2 className="text-sm sm:text-base font-bold mt-0.5">
                    {activeStream.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCameraAngle("wide")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      cameraAngle === "wide"
                        ? "bg-amber-600 text-white"
                        : "bg-white text-slate-800 border border-slate-200"
                    }`}
                  >
                    กล้อง 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setCameraAngle("closeup")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      cameraAngle === "closeup"
                        ? "bg-amber-600 text-white"
                        : "bg-white text-slate-800 border border-slate-200"
                    }`}
                  >
                    กล้อง 2
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Chat Panel */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 flex flex-col h-96 lg:h-auto overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">แชทสดสนามชน</span>
              <Badge variant="success" size="sm">
                Online
              </Badge>
            </div>

            <div className="flex-1 p-4 space-y-2.5 overflow-y-auto text-xs bg-slate-50/50">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-0.5"
                >
                  <div className="text-[11px] font-bold text-amber-700">{msg.user}</div>
                  <div className="text-slate-700">{msg.text}</div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-3 border-t border-slate-100 flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="พิมพ์ข้อความเชียร์หรือสอบถาม..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:bg-white"
              />
              <Button type="submit" variant="primary" size="sm">
                ส่ง
              </Button>
            </form>
          </div>
        </section>
      )}

      {/* Program / Replays List */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          ตารางถ่ายทอดสด & คลิปย้อนหลัง
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {streams.map((stream) => {
            const isSelected = activeStream?.id === stream.id;
            return (
              <div
                key={stream.id}
                onClick={() => setActiveStream(stream)}
                className={`rounded-xl overflow-hidden bg-white border transition-colors cursor-pointer flex flex-col ${
                  isSelected
                    ? "border-amber-500 ring-1 ring-amber-400"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="relative h-40 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stream.thumbnailUrl}
                    alt={stream.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge
                      variant={
                        stream.status === "live"
                          ? "danger"
                          : stream.status === "upcoming"
                          ? "warning"
                          : "neutral"
                      }
                      size="sm"
                      className="bg-white/95"
                    >
                      {stream.scheduleTime}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <div className="text-[11px] text-amber-700 font-semibold">
                    {stream.matchup}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                    {stream.title}
                  </h3>
                  <div className="text-xs text-slate-500 pt-1">
                    {stream.arena} • {formatNumber(stream.viewersCount)} รับชม
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Ticket Passes */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            บัตรรับชมถ่ายทอดสด & แพ็กเกจ VIP (Live Pass)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            ปลดล็อกทุกคู่เดือดและคลังวิดีโอเตะเป้าความละเอียด Full HD
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tickets.map((pass) => (
            <div
              key={pass.id}
              data-product-card="true"
              className={`rounded-xl p-6 border bg-white flex flex-col justify-between gap-4 ${
                pass.recommended ? "border-amber-400" : "border-slate-200"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">{pass.name}</h3>
                  {pass.recommended && (
                    <Badge variant="warning" size="sm">
                      แนะนำคุ้มสุด
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-amber-700 font-medium">{pass.duration}</div>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {pass.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Icon name="check" size={14} className="text-emerald-600" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div>
                  <span className="text-[11px] text-slate-500 block">ค่าบริการ</span>
                  <span className="text-2xl font-bold text-slate-900">
                    {formatCurrency(pass.price)}
                  </span>
                </div>
                <Button
                  variant={pass.recommended ? "amber" : "primary"}
                  size="md"
                  onClick={(e) => {
                    const cardEl = e.currentTarget.closest("[data-product-card]") as HTMLElement | null;
                    addItem(
                      {
                        id: pass.id,
                        code: pass.id.toUpperCase(),
                        name: pass.name,
                        categoryLabel: "บัตรรับชมถ่ายทอดสด",
                        itemType: "livePass",
                        unitPrice: pass.price,
                        subtitle: pass.duration,
                      },
                      1,
                      cardEl
                    );
                  }}
                >
                  ซื้อบัตรรับชม
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
};
