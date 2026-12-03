"use client";

import React, { useEffect, useState } from "react";
import { LiveStreamItem, LiveTicketPass } from "@/type/farmType";
import { farmService } from "@/service/farmService";
import { useCart } from "@/hook/useCart";
import { formatCurrency, formatNumber } from "@/utils/formatNumber";
import { PageShell } from "./PageShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const LiveStreamPageView: React.FC = () => {
  const { cartCount, toastMessage, addToCart } = useCart();

  const [streams, setStreams] = useState<LiveStreamItem[]>([]);
  const [tickets, setTickets] = useState<LiveTicketPass[]>([]);
  const [activeStream, setActiveStream] = useState<LiveStreamItem | null>(null);
  const [cameraAngle, setCameraAngle] = useState<"wide" | "closeup">("wide");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { id: "c1", user: "ซุ้มเพชรน้ำเอก", text: "พายุจูเนียร์แข้งหน้าคมมากครับคู่นี้!" },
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
      <section className="rounded-2xl bg-gradient-to-br from-[#2a0e16] via-[#131826] to-[#0b0f19] border border-rose-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <Badge variant="danger" size="sm">
                CYBER ARENA LIVE
              </Badge>
              <Badge variant="warning" size="sm">
                Full HD 1080p
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              <span>🔴</span>
              <span>ถ่ายทอดสดสนามชน & คลิปคัดเกรดเตะเป้า</span>
            </h1>
            <p className="text-xs sm:text-sm text-rose-100/80 max-w-2xl">
              รับชมการทดสอบเชิงชนสดจากสนามซ้อมมาตรฐาน สลับมุมกล้องได้อิสระ
              พร้อมคลังคลิปเตะเป้าย้อนหลังสำหรับสมาชิก
            </p>
          </div>

          {activeStream && (
            <div className="bg-black/50 border border-rose-500/30 rounded-xl px-4 py-3 text-right shrink-0">
              <div className="text-lg font-black text-rose-400">
                👁️ {formatNumber(activeStream.viewersCount)} คนดูสด
              </div>
              <div className="text-[11px] text-gray-300">{activeStream.arena}</div>
            </div>
          )}
        </div>
      </section>

      {/* Main Live Stage + Chat */}
      {activeStream && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Video Stage */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#111827] border border-gray-800 shadow-2xl flex flex-col">
            <div className="relative aspect-video bg-black overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeStream.thumbnailUrl}
                alt={activeStream.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  cameraAngle === "closeup" ? "scale-115" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />

              {/* Top Overlay */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-rose-600 text-white text-[11px] font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {activeStream.status === "live"
                      ? "LIVE STREAM"
                      : activeStream.status === "upcoming"
                      ? "UPCOMING"
                      : "REPLAY HD"}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-black/70 text-gray-200 text-[11px] border border-gray-700">
                    {cameraAngle === "wide" ? "📷 กล้อง 1: มุมกว้างสังเวียน" : "🎥 กล้อง 2: โคลสอัพเชิงชน"}
                  </span>
                </div>

                <span className="px-2.5 py-1 rounded-md bg-black/70 text-amber-300 text-[11px] font-semibold border border-amber-500/30">
                  {activeStream.stakeLabel}
                </span>
              </div>

              {/* Bottom Overlay */}
              <div className="absolute bottom-3 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="text-xs text-amber-400 font-semibold">
                    {activeStream.matchup}
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                    {activeStream.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCameraAngle("wide")}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      cameraAngle === "wide"
                        ? "bg-amber-500 text-black"
                        : "bg-black/70 text-gray-300 border border-gray-700"
                    }`}
                  >
                    กล้อง 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setCameraAngle("closeup")}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      cameraAngle === "closeup"
                        ? "bg-amber-500 text-black"
                        : "bg-black/70 text-gray-300 border border-gray-700"
                    }`}
                  >
                    กล้อง 2
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Chat Panel */}
          <div className="lg:col-span-4 rounded-2xl bg-[#111827] border border-gray-800 flex flex-col h-96 lg:h-auto overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between">
              <span className="text-xs font-bold text-white">💬 แชทสดสนามชน</span>
              <Badge variant="success" size="sm">
                Online
              </Badge>
            </div>

            <div className="flex-1 p-4 space-y-3 overflow-y-auto text-xs">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-2.5 rounded-xl bg-[#0b101b] border border-gray-800/80 space-y-0.5"
                >
                  <div className="text-[11px] font-bold text-amber-400">{msg.user}</div>
                  <div className="text-gray-200">{msg.text}</div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-3 border-t border-gray-800 flex items-center gap-2 bg-[#0e1422]"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="พิมพ์ข้อความเชียร์หรือสอบถาม..."
                className="flex-1 bg-[#0b101b] border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500"
              />
              <Button type="submit" variant="amber" size="sm">
                ส่ง
              </Button>
            </form>
          </div>
        </section>
      )}

      {/* Program / Replays List */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span>📺</span>
          <span>ตารางถ่ายทอดสด & คลิปย้อนหลัง</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {streams.map((stream) => {
            const isSelected = activeStream?.id === stream.id;
            return (
              <div
                key={stream.id}
                onClick={() => setActiveStream(stream)}
                className={`rounded-xl overflow-hidden bg-[#131a29] border transition-all cursor-pointer flex flex-col ${
                  isSelected
                    ? "border-rose-500 ring-1 ring-rose-500/40"
                    : "border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className="relative h-40 bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stream.thumbnailUrl}
                    alt={stream.title}
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <Badge
                      variant={
                        stream.status === "live"
                          ? "danger"
                          : stream.status === "upcoming"
                          ? "warning"
                          : "neutral"
                      }
                      size="sm"
                    >
                      {stream.scheduleTime}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <div className="text-[11px] text-amber-400 font-semibold">
                    {stream.matchup}
                  </div>
                  <h3 className="text-sm font-bold text-white line-clamp-2">
                    {stream.title}
                  </h3>
                  <div className="text-[11px] text-gray-400 pt-1">
                    {stream.arena} • {formatNumber(stream.viewersCount)} รับชม
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Ticket Passes */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>🎟️</span>
            <span>บัตรรับชมถ่ายทอดสด & แพ็กเกจ VIP (Live Pass)</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            ปลดล็อกทุกคู่เดือดและคลังวิดีโอเตะเป้าความละเอียด Full HD
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tickets.map((pass) => (
            <div
              key={pass.id}
              className={`rounded-2xl p-6 border flex flex-col justify-between gap-4 ${
                pass.recommended
                  ? "bg-gradient-to-br from-[#1d1712] to-[#121929] border-amber-500/50 shadow-xl"
                  : "bg-[#121929] border-gray-800"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-white">{pass.name}</h3>
                  {pass.recommended && (
                    <Badge variant="warning" size="sm">
                      แนะนำคุ้มสุด
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-amber-400 font-medium">{pass.duration}</div>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {pass.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <span className="text-emerald-400">✔</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <div>
                  <span className="text-[10px] text-gray-400 block">ค่าบริการ</span>
                  <span className="text-2xl font-black text-amber-400">
                    {formatCurrency(pass.price)}
                  </span>
                </div>
                <Button
                  variant={pass.recommended ? "amber" : "primary"}
                  size="md"
                  onClick={() => addToCart(1, pass.name)}
                >
                  🎟️ ซื้อบัตรรับชม
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
};
